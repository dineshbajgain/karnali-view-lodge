import { asc, eq, gt } from "drizzle-orm";
import { roomBlocks } from "@/server/db/schema";
import { AppError } from "@/server/errors";
import { recordIdSchema, roomBlockInputSchema } from "@/server/validation/admin";
import { parseOrThrow } from "@/server/validation/parse";
import type { Database, RoomBlock } from "@/types";
import { assertCapacity, requireRoomInventory } from "./availability";

/** Blocks record offline bookings or maintenance; they obey the same capacity rule as confirmed enquiries. */
export async function createRoomBlock(db: Database, rawInput: unknown): Promise<RoomBlock> {
  const input = parseOrThrow(roomBlockInputSchema, rawInput);

  return db.transaction(async (tx) => {
    const inventory = await requireRoomInventory(tx, input.roomSlug, { forUpdate: true });
    await assertCapacity(tx, {
      roomSlug: input.roomSlug,
      start: input.startDate,
      end: input.endDate,
      totalUnits: inventory.totalUnits,
      units: input.units,
    });

    const [block] = await tx
      .insert(roomBlocks)
      .values({
        roomSlug: input.roomSlug,
        startDate: input.startDate,
        endDate: input.endDate,
        units: input.units,
        reason: input.reason ?? null,
      })
      .returning();
    return block;
  });
}

export async function deleteRoomBlock(db: Database, rawId: unknown): Promise<void> {
  const id = parseOrThrow(recordIdSchema, rawId);
  const deleted = await db
    .delete(roomBlocks)
    .where(eq(roomBlocks.id, id))
    .returning({ id: roomBlocks.id });
  if (deleted.length === 0) throw new AppError("NOT_FOUND", "That block no longer exists.");
}

export async function listCurrentRoomBlocks(db: Database, today: string): Promise<RoomBlock[]> {
  return db
    .select()
    .from(roomBlocks)
    .where(gt(roomBlocks.endDate, today))
    .orderBy(asc(roomBlocks.startDate));
}
