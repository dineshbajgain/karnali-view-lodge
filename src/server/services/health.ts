import { sql } from "drizzle-orm";
import { DB_HEALTH_TIMEOUT_MS } from "@/server/constants";
import type { Database } from "@/types";

export async function checkDatabase(
  db: Database,
  timeoutMs: number = DB_HEALTH_TIMEOUT_MS
): Promise<boolean> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<boolean>((resolve) => {
    timer = setTimeout(() => resolve(false), timeoutMs);
  });

  try {
    return await Promise.race([db.execute(sql`select 1`).then(() => true), timeout]);
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
