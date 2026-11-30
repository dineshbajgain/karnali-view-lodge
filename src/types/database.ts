import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import type * as schema from "@/server/db/schema";

export type DatabaseSchema = typeof schema;

/** Any Drizzle Postgres database or transaction (postgres.js in production, PGlite in tests). */
export type Database = PgDatabase<PgQueryResultHKT, DatabaseSchema>;

export interface LockOptions {
  /** Adds `FOR UPDATE`; only meaningful inside a transaction. */
  forUpdate?: boolean;
}
