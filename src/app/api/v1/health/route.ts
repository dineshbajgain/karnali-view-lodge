import { connection } from "next/server";
import { getDb } from "@/server/db/client";
import { describeError } from "@/server/errors";
import { jsonData } from "@/server/http";
import { checkDatabase } from "@/server/services/health";
import type { HealthReport } from "@/types";

export async function GET() {
  await connection();

  const databaseUp = await isDatabaseUp();
  const report: HealthReport = {
    status: databaseUp ? "ok" : "degraded",
    database: databaseUp ? "up" : "down",
    timestamp: new Date().toISOString(),
  };
  return jsonData(report, {
    status: databaseUp ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}

async function isDatabaseUp(): Promise<boolean> {
  try {
    return await checkDatabase(getDb());
  } catch (error) {
    console.error("[api] Health check failed", describeError(error));
    return false;
  }
}
