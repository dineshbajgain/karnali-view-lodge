import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { checkDatabase } from "@/server/services/health";
import type { Database } from "@/types";
import { createTestDatabase, type TestDatabase } from "../../helpers/db";

let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
afterAll(() => testDb.close());

function fakeDatabase(execute: () => Promise<unknown>): Database {
  return { execute } as unknown as Database;
}

describe("checkDatabase", () => {
  it("reports a reachable database as up", async () => {
    expect(await checkDatabase(testDb.db)).toBe(true);
  });

  it("reports failures and timeouts as down", async () => {
    expect(await checkDatabase(fakeDatabase(() => Promise.reject(new Error("down"))))).toBe(false);
    expect(await checkDatabase(fakeDatabase(() => new Promise(() => {})), 10)).toBe(false);
  });
});
