import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import {
  listRoomInventory,
  syncRoomsFromContent,
  updateRoomInventory,
} from "@/server/services/rooms";
import { createTestDatabase, type TestDatabase } from "../../helpers/db";

let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(() => testDb.reset());
afterAll(() => testDb.close());

describe("room inventory", () => {
  it("seeds every room type from content with one active unit", async () => {
    const rooms = await listRoomInventory(testDb.db);

    expect(rooms.map((room) => room.slug)).toEqual([
      "deluxe-river-view",
      "family-river-view",
      "standard-river-view",
      "standard-town-view",
    ]);
    expect(rooms.every((room) => room.totalUnits === 1 && room.isActive)).toBe(true);
  });

  it("updates units and visibility from form values", async () => {
    const room = await updateRoomInventory(testDb.db, {
      slug: "family-river-view",
      totalUnits: "3",
      isActive: false,
    });

    expect(room).toMatchObject({ slug: "family-river-view", totalUnits: 3, isActive: false });
  });

  it("rejects unknown rooms and invalid unit counts", async () => {
    await expect(
      updateRoomInventory(testDb.db, { slug: "penthouse", totalUnits: 1, isActive: true })
    ).rejects.toMatchObject({ code: "ROOM_NOT_FOUND" });
    await expect(
      updateRoomInventory(testDb.db, { slug: "family-river-view", totalUnits: -1, isActive: true })
    ).rejects.toMatchObject({ code: "VALIDATION_ERROR" });
  });
});

describe("syncRoomsFromContent", () => {
  it("adds only missing rooms and never overwrites admin settings", async () => {
    await updateRoomInventory(testDb.db, {
      slug: "deluxe-river-view",
      totalUnits: 4,
      isActive: true,
    });

    expect(await syncRoomsFromContent(testDb.db, ["deluxe-river-view", "garden-suite"])).toBe(1);
    expect(await syncRoomsFromContent(testDb.db, [])).toBe(0);

    const rooms = await listRoomInventory(testDb.db);
    expect(rooms.find((room) => room.slug === "deluxe-river-view")?.totalUnits).toBe(4);
    expect(rooms.some((room) => room.slug === "garden-suite")).toBe(true);
  });
});
