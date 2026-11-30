import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import {
  countEnquiriesByStatus,
  createEnquiry,
  listEnquiries,
  toEnquiryReceipt,
  updateEnquiryStatus,
} from "@/server/services/enquiries";
import { getRoomAvailability } from "@/server/services/availability";
import { updateRoomInventory } from "@/server/services/rooms";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../../helpers/db";
import { buildEnquiryInput, FIXED_NOW, getRoom } from "../../helpers/fixtures";

let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(() => testDb.reset());
afterAll(() => testDb.close());

describe("createEnquiry", () => {
  it("stores a new enquiry with a reference and the current price", async () => {
    const enquiry = await createEnquiry(testDb.db, buildEnquiryInput({ message: "" }), FIXED_NOW);
    const room = getRoom("deluxe-river-view");

    expect(enquiry).toMatchObject({
      status: "new",
      guestPhone: "+9779801234567",
      message: null,
      nightlyRate: room.price,
      currency: room.currency,
    });
    expect(enquiry.reference).toMatch(/^KV-[A-Z2-9]{6}$/);
    expect(toEnquiryReceipt(enquiry)).toEqual({
      reference: enquiry.reference,
      nights: 2,
      totalPrice: 2 * room.price,
      currency: room.currency,
    });
  });

  it("does not let unconfirmed enquiries block the same dates", async () => {
    await createEnquiry(testDb.db, buildEnquiryInput(), FIXED_NOW);
    await expect(
      createEnquiry(testDb.db, buildEnquiryInput({ guestName: "Ram Thapa" }), FIXED_NOW)
    ).resolves.toMatchObject({ status: "new" });
  });

  it("refuses dates already held by a confirmed booking", async () => {
    await insertEnquiry(testDb.db, { status: "confirmed", checkIn: "2026-12-11", checkOut: "2026-12-14" });

    await expect(createEnquiry(testDb.db, buildEnquiryInput(), FIXED_NOW)).rejects.toMatchObject({
      code: "UNAVAILABLE",
      status: 409,
      details: { unavailableDates: ["2026-12-11"] },
    });
  });

  it.each([
    ["an unknown room", { roomSlug: "penthouse" }, "ROOM_NOT_FOUND"],
    ["too many guests", { guests: 3 }, "VALIDATION_ERROR"],
    ["a past check-in", { checkIn: "2026-11-30" }, "INVALID_DATES"],
    ["a filled honeypot", { website: "https://spam.example" }, "VALIDATION_ERROR"],
    ["an invalid phone", { guestPhone: "123" }, "VALIDATION_ERROR"],
  ] as const)("rejects %s", async (_case, overrides, code) => {
    await expect(
      createEnquiry(testDb.db, buildEnquiryInput(overrides), FIXED_NOW)
    ).rejects.toMatchObject({ code });
  });

  it("explains the guest limit", async () => {
    await expect(
      createEnquiry(testDb.db, buildEnquiryInput({ guests: 3 }), FIXED_NOW)
    ).rejects.toMatchObject({ details: { fields: { guests: "This room fits up to 2 guests." } } });
  });

  it("refuses enquiries while the room is switched off", async () => {
    await updateRoomInventory(testDb.db, {
      slug: "deluxe-river-view",
      totalUnits: 1,
      isActive: false,
    });

    await expect(createEnquiry(testDb.db, buildEnquiryInput(), FIXED_NOW)).rejects.toMatchObject({
      code: "UNAVAILABLE",
    });
  });
});

describe("listEnquiries", () => {
  it("lists newest first and filters by status and search text", async () => {
    const older = await insertEnquiry(testDb.db, {
      guestName: "Sita Sharma",
      createdAt: new Date("2026-11-01T00:00:00Z"),
    });
    const newer = await insertEnquiry(testDb.db, {
      guestName: "Ram Thapa",
      guestPhone: "+9779811111111",
      status: "confirmed",
      createdAt: new Date("2026-11-02T00:00:00Z"),
    });

    expect((await listEnquiries(testDb.db)).map((row) => row.id)).toEqual([newer.id, older.id]);
    expect(await listEnquiries(testDb.db, { status: "confirmed" })).toHaveLength(1);
    expect((await listEnquiries(testDb.db, { query: "sita" }))[0].id).toBe(older.id);
    expect((await listEnquiries(testDb.db, { query: "981111" }))[0].id).toBe(newer.id);
    expect((await listEnquiries(testDb.db, { query: older.reference }))[0].id).toBe(older.id);
    expect(await listEnquiries(testDb.db, { limit: 1 })).toHaveLength(1);
  });

  it("treats LIKE wildcards in the search as plain text", async () => {
    await insertEnquiry(testDb.db);
    expect(await listEnquiries(testDb.db, { query: "%" })).toEqual([]);
    expect(await listEnquiries(testDb.db, { query: "_" })).toEqual([]);
  });
});

describe("countEnquiriesByStatus", () => {
  it("returns a count for every status, including zeros", async () => {
    await insertEnquiry(testDb.db);
    await insertEnquiry(testDb.db);
    await insertEnquiry(testDb.db, { status: "confirmed" });

    expect(await countEnquiriesByStatus(testDb.db)).toEqual({
      new: 2,
      contacted: 0,
      confirmed: 1,
      cancelled: 0,
    });
  });
});

describe("updateEnquiryStatus", () => {
  it("moves an enquiry through its statuses", async () => {
    const enquiry = await insertEnquiry(testDb.db);

    const contacted = await updateEnquiryStatus(testDb.db, { id: enquiry.id, status: "contacted" });
    expect(contacted.status).toBe("contacted");
    expect(contacted.updatedAt.getTime()).toBeGreaterThanOrEqual(enquiry.updatedAt.getTime());

    const confirmed = await updateEnquiryStatus(testDb.db, { id: enquiry.id, status: "confirmed" });
    expect(confirmed.status).toBe("confirmed");
  });

  it("refuses to confirm an overlapping enquiry when the room is full", async () => {
    await insertEnquiry(testDb.db, { status: "confirmed" });
    const second = await insertEnquiry(testDb.db, { checkIn: "2026-12-11", checkOut: "2026-12-13" });

    await expect(
      updateEnquiryStatus(testDb.db, { id: second.id, status: "confirmed" })
    ).rejects.toMatchObject({ code: "UNAVAILABLE", details: { unavailableDates: ["2026-12-11"] } });
    expect((await listEnquiries(testDb.db, { query: second.reference }))[0].status).toBe("new");
  });

  it("does not re-check capacity for an already confirmed enquiry", async () => {
    const enquiry = await insertEnquiry(testDb.db, { status: "confirmed" });
    await updateRoomInventory(testDb.db, { slug: enquiry.roomSlug, totalUnits: 0, isActive: true });

    await expect(
      updateEnquiryStatus(testDb.db, { id: enquiry.id, status: "confirmed" })
    ).resolves.toMatchObject({ status: "confirmed" });
  });

  it("frees the dates when a confirmed booking is cancelled", async () => {
    const enquiry = await insertEnquiry(testDb.db, { status: "confirmed" });
    await updateEnquiryStatus(testDb.db, { id: enquiry.id, status: "cancelled" });

    const availability = await getRoomAvailability(testDb.db, enquiry.roomSlug, {
      start: enquiry.checkIn,
      end: enquiry.checkOut,
    });
    expect(availability.unavailableDates).toEqual([]);
  });

  it("rejects unknown ids and invalid statuses", async () => {
    await expect(
      updateEnquiryStatus(testDb.db, { id: "6f1c1d5e-0c39-4d47-9f3e-1d2b3c4d5e6f", status: "new" })
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(
      updateEnquiryStatus(testDb.db, { id: "not-a-uuid", status: "paid" })
    ).rejects.toMatchObject({ code: "VALIDATION_ERROR" });
  });
});
