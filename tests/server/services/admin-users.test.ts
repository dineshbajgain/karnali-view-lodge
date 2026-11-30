import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { adminUsers } from "@/server/db/schema";
import { authenticateAdmin, upsertAdminUser } from "@/server/services/admin-users";
import { createTestDatabase, type TestDatabase } from "../../helpers/db";

const credentials = { email: " Owner@Example.com ", password: "a-long-password-123" };
let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(() => testDb.reset());
afterAll(() => testDb.close());

describe("upsertAdminUser", () => {
  it("creates an admin with a normalized email and a hashed password", async () => {
    const admin = await upsertAdminUser(testDb.db, credentials);
    const [stored] = await testDb.db.select().from(adminUsers);

    expect(admin).toEqual({ userId: stored.id, email: "owner@example.com" });
    expect(stored.passwordHash).toMatch(/^scrypt\$/);
    expect(stored.passwordHash).not.toContain(credentials.password);
  });

  it("resets the password of an existing admin", async () => {
    const first = await upsertAdminUser(testDb.db, credentials);
    const second = await upsertAdminUser(testDb.db, {
      email: "owner@example.com",
      password: "a-brand-new-password",
    });

    expect(second.userId).toBe(first.userId);
    expect(await authenticateAdmin(testDb.db, credentials)).toBeNull();
    expect(
      await authenticateAdmin(testDb.db, {
        email: "owner@example.com",
        password: "a-brand-new-password",
      })
    ).toEqual(first);
  });

  it("rejects short passwords", async () => {
    await expect(
      upsertAdminUser(testDb.db, { email: "owner@example.com", password: "short" })
    ).rejects.toMatchObject({
      code: "VALIDATION_ERROR",
      details: { fields: { password: "Use at least 12 characters." } },
    });
  });
});

describe("authenticateAdmin", () => {
  it("accepts the right password and rejects everything else", async () => {
    const admin = await upsertAdminUser(testDb.db, credentials);

    expect(await authenticateAdmin(testDb.db, credentials)).toEqual(admin);
    expect(
      await authenticateAdmin(testDb.db, { email: credentials.email, password: "wrong-password" })
    ).toBeNull();
    expect(
      await authenticateAdmin(testDb.db, {
        email: "nobody@example.com",
        password: credentials.password,
      })
    ).toBeNull();
    expect(await authenticateAdmin(testDb.db, { email: "not-an-email" })).toBeNull();
  });
});
