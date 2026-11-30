import { eq } from "drizzle-orm";
import { getDummyPasswordHash, hashPassword, verifyPassword } from "@/server/auth/password";
import { adminUsers } from "@/server/db/schema";
import { adminCredentialsSchema, loginSchema } from "@/server/validation/admin";
import { parseOrThrow } from "@/server/validation/parse";
import type { AdminSession, Database } from "@/types";

/** Creates the admin, or resets the password if the email already exists. */
export async function upsertAdminUser(db: Database, rawInput: unknown): Promise<AdminSession> {
  const { email, password } = parseOrThrow(adminCredentialsSchema, rawInput);
  const passwordHash = await hashPassword(password);

  const [admin] = await db
    .insert(adminUsers)
    .values({ email, passwordHash })
    .onConflictDoUpdate({ target: adminUsers.email, set: { passwordHash } })
    .returning({ userId: adminUsers.id, email: adminUsers.email });
  return admin;
}

export async function authenticateAdmin(
  db: Database,
  rawInput: unknown
): Promise<AdminSession | null> {
  const parsed = loginSchema.safeParse(rawInput);
  if (!parsed.success) return null;

  const [admin] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, parsed.data.email))
    .limit(1);

  const storedHash = admin?.passwordHash ?? (await getDummyPasswordHash());
  const passwordMatches = await verifyPassword(parsed.data.password, storedHash);
  return admin && passwordMatches ? { userId: admin.id, email: admin.email } : null;
}
