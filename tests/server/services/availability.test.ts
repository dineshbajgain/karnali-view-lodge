import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { roomBlocks } from "@/server/db/schema";
import {
  assertCapacity,
  findFullyBookedNights,
  getRoomAvailability,
  getRoomInventory,
} from "@/server/services/availability";
import { updateRoomInventory } from "@/server/services/rooms";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../../helpers/db";

const range = { start: "2026-12-08", end: "2026-12-16" };
const slug = "deluxe-river-view";
let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(() => testDb.reset());
afterAll(() => testDb.close());

describe("findFullyBookedNights", () => {
  const occupancies = [
    { start: "2026-12-10", end: "2026-12-12", units: 1 },
    { start: "2026-12-11", end: "2026-12-13", units: 1 },
  ];

  it("counts overlapping units per night, excluding the check-out day", () => {
    const window = { start: "2026-12-09", end: "2026-12-14" };

    expect(findFullyBookedNights(window, occupancies, 1)).toEqual([
      "2026-12-10",
      "2026-12-11",
      "2026-12-12",
    ]);
    expect(findFullyBookedNights(window, occupancies, 2)).toEqual(["2026-12-11"]);
    expect(findFullyBookedNights(window, occupancies, 3, 2)).toEqual(["2026-12-11"]);
    expect(findFullyBookedNights(window, [], 0)).toHaveLength(5);
  });
});

describe("getRoomAvailability", () => {
  it("ignores enquiries that are not confirmed", async () => {
    await insertEnquiry(testDb.db, { status: "new" });
    await insertEnquiry(testDb.db, { status: "contacted" });
    await insertEnquiry(testDb.db, { status: "cancelled" });

    const availability = await getRoomAvailability(testDb.db, slug, range);
    expect(availability).toEqual({ roomSlug: slug, ...range, totalUnits: 1, unavailableDates: [] });
  });

  it("blocks nights held by confirmed enquiries and manual blocks", async () => {
    await insertEnquiry(testDb.db, { status: "confirmed" });
    await insertEnquiry(testDb.db, {
      status: "confirmed",
      roomSlug: "family-river-view",
    });
    await testDb.db
      .insert(roomBlocks)
      .values({ roomSlug: slug, startDate: "2026-12-14", endDate: "2026-12-15" });

    const { unavailableDates } = await getRoomAvailability(testDb.db, slug, range);
    expect(unavailableDates).toEqual(["2026-12-10", "2026-12-11", "2026-12-14"]);
  });

  it("only fills a night when every unit is taken", async () => {
    await updateRoomInventory(testDb.db, { slug, totalUnits: 2, isActive: true });
    await insertEnquiry(testDb.db, { status: "confirmed" });

    expect((await getRoomAvailability(testDb.db, slug, range)).unavailableDates).toEqual([]);

    await insertEnquiry(testDb.db, { status: "confirmed", checkIn: "2026-12-11" });
    expect((await getRoomAvailability(testDb.db, slug, range)).unavailableDates).toEqual([
      "2026-12-11",
    ]);
  });

  it("marks every night unavailable while the room is switched off", async () => {
    await updateRoomInventory(testDb.db, { slug, totalUnits: 1, isActive: false });

    const availability = await getRoomAvailability(testDb.db, slug, range);
    expect(availability.totalUnits).toBe(0);
    expect(availability.unavailableDates).toHaveLength(8);
  });

  it("rejects unknown rooms", async () => {
    await expect(getRoomAvailability(testDb.db, "penthouse", range)).rejects.toMatchObject({
      code: "ROOM_NOT_FOUND",
      status: 404,
    });
  });
});

describe("assertCapacity", () => {
  it("lists the clashing nights and can exclude the enquiry being confirmed", async () => {
    const booked = await insertEnquiry(testDb.db, { status: "confirmed" });
    const check = { roomSlug: slug, start: "2026-12-11", end: "2026-12-13", totalUnits: 1 };

    await expect(assertCapacity(testDb.db, check)).rejects.toMatchObject({
      code: "UNAVAILABLE",
      details: { unavailableDates: ["2026-12-11"] },
    });
    await expect(
      assertCapacity(testDb.db, { ...check, excludeEnquiryId: booked.id })
    ).resolves.toBeUndefined();
  });
});

describe("getRoomInventory", () => {
  it("returns the room, locking it inside a transaction when asked", async () => {
    const locked = await testDb.db.transaction((tx) =>
      getRoomInventory(tx, slug, { forUpdate: true })
    );

    expect(locked).toMatchObject({ slug, totalUnits: 1, isActive: true });
    expect(await getRoomInventory(testDb.db, "penthouse")).toBeNull();
  });
});
