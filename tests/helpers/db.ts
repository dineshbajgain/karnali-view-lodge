import { PGlite } from "@electric-sql/pglite";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { rooms } from "@/../content/rooms";
import * as schema from "@/server/db/schema";
import { syncRoomsFromContent } from "@/server/services/rooms";
import type { Database, Enquiry, NewEnquiry } from "@/types";

/** In-process Postgres (PGlite) migrated with the same SQL files production uses. */
export async function createTestDatabase() {
  const client = new PGlite();
  const pglite = drizzle(client, { schema });
  await migrate(pglite, { migrationsFolder: "drizzle" });
  const db: Database = pglite;

  return {
    db,
    async reset() {
      await db.execute(sql`truncate table enquiries, room_blocks, admin_users, rooms cascade`);
      await syncRoomsFromContent(
        db,
        rooms.map((room) => room.slug)
      );
    },
    close: () => client.close(),
  };
}

export type TestDatabase = Awaited<ReturnType<typeof createTestDatabase>>;

let referenceCounter = 0;

export async function insertEnquiry(
  db: Database,
  overrides: Partial<NewEnquiry> = {}
): Promise<Enquiry> {
  referenceCounter += 1;
  const [enquiry] = await db
    .insert(schema.enquiries)
    .values({
      reference: `KV-T${String(referenceCounter).padStart(5, "0")}`,
      roomSlug: "deluxe-river-view",
      checkIn: "2026-12-10",
      checkOut: "2026-12-12",
      guests: 2,
      guestName: "Test Guest",
      guestPhone: "+9779800000000",
      locale: "en",
      nightlyRate: 3500,
      currency: "NPR",
      ...overrides,
    })
    .returning();
  return enquiry;
}
