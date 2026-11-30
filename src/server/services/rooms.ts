import { asc, eq } from "drizzle-orm";
import { rooms } from "@/server/db/schema";
import { AppError } from "@/server/errors";
import { roomInventoryUpdateSchema } from "@/server/validation/admin";
import { parseOrThrow } from "@/server/validation/parse";
import type { Database, RoomInventory } from "@/types";

export async function listRoomInventory(db: Database): Promise<RoomInventory[]> {
  return db.select().from(rooms).orderBy(asc(rooms.slug));
}

export async function updateRoomInventory(
  db: Database,
  rawInput: unknown
): Promise<RoomInventory> {
  const input = parseOrThrow(roomInventoryUpdateSchema, rawInput);
  const [room] = await db
    .update(rooms)
    .set({ totalUnits: input.totalUnits, isActive: input.isActive })
    .where(eq(rooms.slug, input.slug))
    .returning();
  if (!room) throw new AppError("ROOM_NOT_FOUND", "We couldn't find that room.");
  return room;
}

/** Adds room types that exist in content/rooms.ts but not yet in the database; never overwrites admin edits. */
export async function syncRoomsFromContent(
  db: Database,
  slugs: readonly string[]
): Promise<number> {
  if (slugs.length === 0) return 0;
  const inserted = await db
    .insert(rooms)
    .values(slugs.map((slug) => ({ slug })))
    .onConflictDoNothing({ target: rooms.slug })
    .returning({ slug: rooms.slug });
  return inserted.length;
}
