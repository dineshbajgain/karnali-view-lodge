import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import {
  createRoomBlock,
  deleteRoomBlock,
  listCurrentRoomBlocks,
} from "@/server/services/room-blocks";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../../helpers/db";
import { FIXED_TODAY } from "../../helpers/fixtures";

const slug = "deluxe-river-view";
const blockInput = { roomSlug: slug, startDate: "2026-12-20", endDate: "2026-12-22", units: "1" };
let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(() => testDb.reset());
afterAll(() => testDb.close());

describe("createRoomBlock", () => {
  it("stores a block from form values", async () => {
    const block = await createRoomBlock(testDb.db, { ...blockInput, reason: "" });

    expect(block).toMatchObject({
      roomSlug: slug,
      startDate: "2026-12-20",
      endDate: "2026-12-22",
      units: 1,
      reason: null,
    });
  });

  it("refuses to block nights already taken by a confirmed booking", async () => {
    await insertEnquiry(testDb.db, {
      status: "confirmed",
      checkIn: "2026-12-21",
      checkOut: "2026-12-23",
    });

    await expect(createRoomBlock(testDb.db, blockInput)).rejects.toMatchObject({
      code: "UNAVAILABLE",
      details: { unavailableDates: ["2026-12-21"] },
    });
  });

  it("refuses more units than the room type has", async () => {
    await expect(createRoomBlock(testDb.db, { ...blockInput, units: "2" })).rejects.toMatchObject({
      code: "UNAVAILABLE",
    });
  });

  it("rejects unknown rooms and inverted dates", async () => {
    await expect(
      createRoomBlock(testDb.db, { ...blockInput, roomSlug: "penthouse" })
    ).rejects.toMatchObject({ code: "ROOM_NOT_FOUND" });
    await expect(
      createRoomBlock(testDb.db, { ...blockInput, endDate: "2026-12-19" })
    ).rejects.toMatchObject({ code: "VALIDATION_ERROR", details: { fields: { endDate: expect.any(String) } } });
  });
});

describe("deleteRoomBlock", () => {
  it("deletes a block once", async () => {
    const block = await createRoomBlock(testDb.db, blockInput);

    await expect(deleteRoomBlock(testDb.db, block.id)).resolves.toBeUndefined();
    await expect(deleteRoomBlock(testDb.db, block.id)).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(deleteRoomBlock(testDb.db, "not-a-uuid")).rejects.toMatchObject({
      code: "VALIDATION_ERROR",
    });
  });
});

describe("listCurrentRoomBlocks", () => {
  it("lists blocks that haven't ended, soonest first", async () => {
    await createRoomBlock(testDb.db, {
      ...blockInput,
      roomSlug: "family-river-view",
      startDate: "2026-11-25",
      endDate: FIXED_TODAY,
    });
    const later = await createRoomBlock(testDb.db, blockInput);
    const current = await createRoomBlock(testDb.db, {
      ...blockInput,
      startDate: "2026-11-30",
      endDate: "2026-12-02",
    });

    const blocks = await listCurrentRoomBlocks(testDb.db, FIXED_TODAY);
    expect(blocks.map((block) => block.id)).toEqual([current.id, later.id]);
  });
});
