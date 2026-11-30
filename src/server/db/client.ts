import "server-only";
import { getServerEnv } from "@/server/env";
import type { Database } from "@/types";
import { createDatabase } from "./connection";

const globalForDb = globalThis as typeof globalThis & { kvlDatabase?: Database };

/** One pool per process; cached on globalThis so dev hot reloads don't leak connections. */
export function getDb(): Database {
  globalForDb.kvlDatabase ??= createDatabase(getServerEnv().DATABASE_URL).db;
  return globalForDb.kvlDatabase;
}
