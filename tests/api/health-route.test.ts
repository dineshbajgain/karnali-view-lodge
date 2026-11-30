import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/v1/health/route";
import type { Database } from "@/types";
import { createTestDatabase, type TestDatabase } from "../helpers/db";

const state = vi.hoisted(() => ({ db: undefined as Database | undefined }));

vi.mock("@/server/db/client", () => ({
  getDb: () => {
    if (!state.db) throw new Error("Invalid or missing environment variables: DATABASE_URL");
    return state.db;
  },
}));
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: async () => {},
}));

let testDb: TestDatabase;

beforeAll(async () => {
  testDb = await createTestDatabase();
});
afterEach(() => vi.restoreAllMocks());
afterAll(() => testDb.close());

describe("GET /api/v1/health", () => {
  it("reports ok when the database answers", async () => {
    state.db = testDb.db;

    const response = await GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect((await response.json()).data).toMatchObject({ status: "ok", database: "up" });
  });

  it("reports degraded with 503 when the database is unavailable", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    state.db = undefined;

    const response = await GET();

    expect(response.status).toBe(503);
    expect((await response.json()).data).toMatchObject({ status: "degraded", database: "down" });
    expect(log).toHaveBeenCalledWith("[api] Health check failed", { name: "Error" });
  });
});
