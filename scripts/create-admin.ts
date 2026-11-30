import { loadEnvConfig } from "@next/env";
import { createDatabase } from "@/server/db/connection";
import { AppError } from "@/server/errors";
import { upsertAdminUser } from "@/server/services/admin-users";
import { prompt, readRequiredEnv } from "./script-helpers";

loadEnvConfig(process.cwd());

async function main() {
  const email = process.env.ADMIN_EMAIL || (await prompt("Admin email: "));
  const password =
    process.env.ADMIN_PASSWORD || (await prompt("Password (12+ characters): ", { hidden: true }));

  const { db, close } = createDatabase(readRequiredEnv("DATABASE_URL"), { max: 1 });
  try {
    await upsertAdminUser(db, { email, password });
    console.log("Admin account saved. Sign in at /admin/login.");
  } finally {
    await close();
  }
}

main().catch((error: unknown) => {
  const fields = error instanceof AppError ? Object.values(error.details.fields ?? {}) : [];
  const message = error instanceof Error ? error.message : String(error);
  console.error("Could not save the admin account:", [message, ...fields].join(" "));
  process.exitCode = 1;
});
