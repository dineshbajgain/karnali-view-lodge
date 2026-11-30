import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getNotificationConfig, getServerEnv, resetServerEnvCache } from "@/server/env";
import { catchError } from "../helpers/assertions";
import { TEST_SECRET } from "../helpers/fixtures";

function stubValidEnv() {
  vi.stubEnv("DATABASE_URL", "postgres://kvl@localhost:5432/kvl");
  vi.stubEnv("SESSION_SECRET", TEST_SECRET);
  vi.stubEnv("SESSION_COOKIE_SECURE", "false");
  vi.stubEnv("RESEND_API_KEY", "");
  vi.stubEnv("NOTIFY_EMAIL_FROM", "");
  vi.stubEnv("NOTIFY_EMAIL_TO", "");
}

beforeEach(() => resetServerEnvCache());
afterEach(() => {
  vi.unstubAllEnvs();
  resetServerEnvCache();
});

describe("getServerEnv", () => {
  it("parses, normalizes and caches the environment", () => {
    stubValidEnv();

    const env = getServerEnv();

    expect(env.SESSION_COOKIE_SECURE).toBe(false);
    expect(env.RESEND_API_KEY).toBeUndefined();
    expect(getServerEnv()).toBe(env);
  });

  it("defaults secure cookies on in production", () => {
    stubValidEnv();
    vi.stubEnv("SESSION_COOKIE_SECURE", "");
    vi.stubEnv("NODE_ENV", "production");

    expect(getServerEnv().SESSION_COOKIE_SECURE).toBe(true);
  });

  it("names invalid variables without echoing their values", () => {
    stubValidEnv();
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("SESSION_SECRET", "too-short-secret-value");

    const error = catchError(() => getServerEnv());

    expect(String(error)).toContain(
      "Invalid or missing environment variables: DATABASE_URL, SESSION_SECRET"
    );
    expect(String(error)).not.toContain("too-short-secret-value");
  });
});

describe("getNotificationConfig", () => {
  const base = {
    DATABASE_URL: "postgres://x",
    SESSION_SECRET: TEST_SECRET,
    SESSION_COOKIE_SECURE: false,
  };

  it("is enabled only when every Resend setting is present", () => {
    expect(getNotificationConfig({ ...base, RESEND_API_KEY: "re_test" })).toBeNull();
    expect(
      getNotificationConfig({
        ...base,
        RESEND_API_KEY: "re_test",
        NOTIFY_EMAIL_FROM: "Lodge <bookings@example.com>",
        NOTIFY_EMAIL_TO: "owner@example.com",
      })
    ).toEqual({
      apiKey: "re_test",
      from: "Lodge <bookings@example.com>",
      to: "owner@example.com",
    });
  });

  it("reads the process environment by default", () => {
    stubValidEnv();
    expect(getNotificationConfig()).toBeNull();
  });
});
