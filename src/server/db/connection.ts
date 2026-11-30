import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { DB_POOL_SIZE } from "@/server/constants";
import * as schema from "./schema";

export function createDatabase(url: string, { max = DB_POOL_SIZE } = {}) {
  const client = postgres(url, {
    max,
    idle_timeout: 30,
    connect_timeout: 10,
    onnotice: () => {},
  });

  return {
    db: drizzle(client, { schema }),
    close: () => client.end({ timeout: 5 }),
  };
}
