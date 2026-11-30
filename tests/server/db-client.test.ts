import { afterEach, describe, expect, it, vi } from "vitest";
import { getDb } from "@/server/db/client";
import { createDatabase } from "@/server/db/connection";
import { resetServerEnvCache } from "@/server/env";
import { TEST_SECRET } from "../helpers/fixtures";

afterEach(() => {
  vi.unstubAllEnvs();
  resetServerEnvCache();
});

describe("database connection", () => {
  it("creates a lazy client that can be closed without ever connecting", async () => {
    const { db, close } = createDatabase("postgres://kvl:pw@127.0.0.1:1/kvl", { max: 1 });

    expect(typeof db.select).toBe("function");
    await expect(close()).resolves.toBeUndefined();
  });

  it("reuses one pool per process", () => {
    vi.stubEnv("DATABASE_URL", "postgres://kvl:pw@127.0.0.1:1/kvl");
    vi.stubEnv("SESSION_SECRET", TEST_SECRET);

    expect(getDb()).toBe(getDb());
  });
});
