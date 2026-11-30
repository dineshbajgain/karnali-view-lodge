import { loadEnvConfig } from "@next/env";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { rooms } from "@/../content/rooms";
import { createDatabase } from "@/server/db/connection";
import { syncRoomsFromContent } from "@/server/services/rooms";
import { readRequiredEnv } from "./script-helpers";

loadEnvConfig(process.cwd());

async function main() {
  const { db, close } = createDatabase(readRequiredEnv("DATABASE_URL"), { max: 1 });
  try {
    await migrate(db, { migrationsFolder: "drizzle" });
    const added = await syncRoomsFromContent(
      db,
      rooms.map((room) => room.slug)
    );
    console.log(`Database is up to date. Room types added: ${added}.`);
  } finally {
    await close();
  }
}

main().catch((error: unknown) => {
  console.error("Migration failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
