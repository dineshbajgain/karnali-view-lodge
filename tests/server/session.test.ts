import { SignJWT } from "jose";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createSessionToken,
  endAdminSession,
  getAdminSession,
  requireAdmin,
  startAdminSession,
  verifySessionToken,
} from "@/server/auth/session";
import { SESSION_COOKIE_NAME, SESSION_ISSUER, SESSION_TTL_SECONDS } from "@/server/constants";
import { resetServerEnvCache } from "@/server/env";
import { TEST_SECRET } from "../helpers/fixtures";

const { cookieStore, RedirectSignal } = await vi.hoisted(async () => {
  const helpers = await import("../helpers/next-mocks");
  return { cookieStore: helpers.createCookieStore(), RedirectSignal: helpers.RedirectSignal };
});

vi.mock("next/headers", () => ({ cookies: async () => cookieStore }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
}));

const cookieJar = () => cookieStore.jar;

const session = { userId: "6f1c1d5e-0c39-4d47-9f3e-1d2b3c4d5e6f", email: "owner@example.com" };
const secret = new TextEncoder().encode(TEST_SECRET);

beforeEach(() => {
  vi.stubEnv("DATABASE_URL", "postgres://kvl@localhost/kvl");
  vi.stubEnv("SESSION_SECRET", TEST_SECRET);
  vi.stubEnv("SESSION_COOKIE_SECURE", "false");
  resetServerEnvCache();
  cookieJar().clear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  resetServerEnvCache();
});

describe("session tokens", () => {
  it("round-trips a signed session", async () => {
    const token = await createSessionToken(session, TEST_SECRET);
    expect(await verifySessionToken(token, TEST_SECRET)).toEqual(session);
  });

  it("rejects missing, tampered, expired and foreign tokens", async () => {
    const token = await createSessionToken(session, TEST_SECRET);
    const expired = await createSessionToken(
      session,
      TEST_SECRET,
      Date.now() - (SESSION_TTL_SECONDS + 60) * 1000
    );
    const foreign = await new SignJWT({ email: session.email })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(session.userId)
      .setIssuer("someone-else")
      .setExpirationTime("1h")
      .sign(secret);
    const withoutEmail = await new SignJWT({})
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(session.userId)
      .setIssuer(SESSION_ISSUER)
      .setExpirationTime("1h")
      .sign(secret);

    expect(await verifySessionToken(undefined, TEST_SECRET)).toBeNull();
    expect(await verifySessionToken(token, `${TEST_SECRET}-other`)).toBeNull();
    expect(await verifySessionToken(`${token}x`, TEST_SECRET)).toBeNull();
    expect(await verifySessionToken(expired, TEST_SECRET)).toBeNull();
    expect(await verifySessionToken(foreign, TEST_SECRET)).toBeNull();
    expect(await verifySessionToken(withoutEmail, TEST_SECRET)).toBeNull();
  });
});

describe("admin session cookies", () => {
  it("sets an httpOnly cookie scoped to /admin and reads it back", async () => {
    await startAdminSession(session);

    const cookie = cookieJar().get(SESSION_COOKIE_NAME);
    expect(cookie?.options).toMatchObject({
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      path: "/admin",
      maxAge: SESSION_TTL_SECONDS,
    });
    expect(await getAdminSession()).toEqual(session);
    expect(await requireAdmin()).toEqual(session);
  });

  it("redirects to the login page without a valid session", async () => {
    await expect(requireAdmin()).rejects.toMatchObject({ url: "/admin/login" });
  });

  it("clears the cookie on sign-out", async () => {
    await startAdminSession(session);
    await endAdminSession();

    expect(cookieJar().get(SESSION_COOKIE_NAME)).toMatchObject({
      value: "",
      options: { maxAge: 0, path: "/admin" },
    });
    expect(await getAdminSession()).toBeNull();
  });
});
