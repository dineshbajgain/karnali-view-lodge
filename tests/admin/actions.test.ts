import { refresh } from "next/cache";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createRoomBlockAction,
  deleteRoomBlockAction,
  loginAction,
  logoutAction,
  updateEnquiryStatusAction,
  updateRoomInventoryAction,
} from "@/app/admin/actions";
import { IDLE_ACTION_STATE } from "@/lib/constants";
import { createSessionToken } from "@/server/auth/session";
import { SESSION_COOKIE_NAME } from "@/server/constants";
import { resetServerEnvCache } from "@/server/env";
import { loginRateLimiter } from "@/server/rate-limit";
import { upsertAdminUser } from "@/server/services/admin-users";
import { listEnquiries } from "@/server/services/enquiries";
import { listCurrentRoomBlocks } from "@/server/services/room-blocks";
import { listRoomInventory } from "@/server/services/rooms";
import type { Database } from "@/types";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../helpers/db";
import { FIXED_TODAY, TEST_SECRET } from "../helpers/fixtures";

const { cookieStore, RedirectSignal } = await vi.hoisted(async () => {
  const helpers = await import("../helpers/next-mocks");
  return { cookieStore: helpers.createCookieStore(), RedirectSignal: helpers.RedirectSignal };
});
const mocks = vi.hoisted(() => ({ db: undefined as Database | undefined }));

vi.mock("next/headers", () => ({
  cookies: async () => cookieStore,
  headers: async () => new Headers({ "x-forwarded-for": "203.0.113.40" }),
}));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new RedirectSignal(url);
  },
}));
vi.mock("next/cache", () => ({ refresh: vi.fn() }));
vi.mock("@/server/db/client", () => ({
  getDb: () => {
    if (!mocks.db) throw new Error("connect ECONNREFUSED");
    return mocks.db;
  },
}));

const ADMIN = { email: "owner@example.com", password: "a-long-password-123" };
let testDb: TestDatabase;

function form(values: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) formData.set(key, value);
  return formData;
}

async function signIn() {
  const session = await upsertAdminUser(testDb.db, ADMIN);
  cookieStore.set(SESSION_COOKIE_NAME, await createSessionToken(session, TEST_SECRET));
}

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(async () => {
  vi.stubEnv("DATABASE_URL", "postgres://kvl@localhost/kvl");
  vi.stubEnv("SESSION_SECRET", TEST_SECRET);
  vi.stubEnv("SESSION_COOKIE_SECURE", "false");
  resetServerEnvCache();
  loginRateLimiter.reset();
  cookieStore.jar.clear();
  vi.mocked(refresh).mockClear();
  mocks.db = testDb.db;
  await testDb.reset();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});
afterAll(() => testDb.close());

describe("loginAction", () => {
  it("signs in with the right password and redirects to the dashboard", async () => {
    await upsertAdminUser(testDb.db, ADMIN);

    await expect(loginAction(IDLE_ACTION_STATE, form(ADMIN))).rejects.toMatchObject({
      url: "/admin",
    });
    expect(cookieStore.jar.get(SESSION_COOKIE_NAME)?.value).toMatch(/^ey/);
  });

  it("rejects wrong credentials without saying which part was wrong", async () => {
    await upsertAdminUser(testDb.db, ADMIN);

    const state = await loginAction(
      IDLE_ACTION_STATE,
      form({ email: ADMIN.email, password: "wrong-password" })
    );

    expect(state).toEqual({ status: "error", message: "Incorrect email or password." });
    expect(cookieStore.jar.has(SESSION_COOKIE_NAME)).toBe(false);
  });

  it("slows down password guessing", async () => {
    const attempt = () =>
      loginAction(IDLE_ACTION_STATE, form({ email: ADMIN.email, password: "guess-123" }));
    for (let count = 0; count < 5; count += 1) await attempt();

    expect((await attempt()).message).toMatch(/Too many sign-in attempts/);
  });
});

describe("logoutAction", () => {
  it("clears the session and returns to the login page", async () => {
    await signIn();

    await expect(logoutAction()).rejects.toMatchObject({ url: "/admin/login" });
    expect(cookieStore.jar.get(SESSION_COOKIE_NAME)?.value).toBe("");
  });
});

describe("admin mutations", () => {
  it("require a valid session", async () => {
    const enquiry = await insertEnquiry(testDb.db);

    await expect(
      updateEnquiryStatusAction(IDLE_ACTION_STATE, form({ id: enquiry.id, status: "confirmed" }))
    ).rejects.toBeInstanceOf(RedirectSignal);
    expect((await listEnquiries(testDb.db))[0].status).toBe("new");
  });

  it("update enquiry status and refresh the page", async () => {
    await signIn();
    const enquiry = await insertEnquiry(testDb.db);

    const state = await updateEnquiryStatusAction(
      IDLE_ACTION_STATE,
      form({ id: enquiry.id, status: "contacted" })
    );

    expect(state).toEqual({ status: "success", message: "Enquiry updated." });
    expect(refresh).toHaveBeenCalledOnce();
    expect((await listEnquiries(testDb.db))[0].status).toBe("contacted");
  });

  it("explain why a confirmation was refused", async () => {
    await signIn();
    await insertEnquiry(testDb.db, { status: "confirmed" });
    const clash = await insertEnquiry(testDb.db);

    const state = await updateEnquiryStatusAction(
      IDLE_ACTION_STATE,
      form({ id: clash.id, status: "confirmed" })
    );

    expect(state.status).toBe("error");
    expect(state.message).toContain("2026-12-10, 2026-12-11");
    expect(refresh).not.toHaveBeenCalled();
  });

  it("save room settings from the form", async () => {
    await signIn();

    const state = await updateRoomInventoryAction(
      IDLE_ACTION_STATE,
      form({ slug: "family-river-view", totalUnits: "2" })
    );

    expect(state.status).toBe("success");
    const family = (await listRoomInventory(testDb.db)).find(
      (room) => room.slug === "family-river-view"
    );
    expect(family).toMatchObject({ totalUnits: 2, isActive: false });
  });

  it("create and delete date blocks", async () => {
    await signIn();
    const values = {
      roomSlug: "deluxe-river-view",
      startDate: "2026-12-20",
      endDate: "2026-12-22",
      units: "1",
      reason: "Walk-in guest",
    };

    expect(await createRoomBlockAction(IDLE_ACTION_STATE, form(values))).toEqual({
      status: "success",
      message: "Dates blocked.",
    });
    const invalid = await createRoomBlockAction(
      IDLE_ACTION_STATE,
      form({ ...values, endDate: "2026-12-19" })
    );
    expect(invalid.message).toContain("The end date must be after the start date.");

    const [block] = await listCurrentRoomBlocks(testDb.db, FIXED_TODAY);
    await deleteRoomBlockAction(form({ id: block.id }));
    expect(await listCurrentRoomBlocks(testDb.db, FIXED_TODAY)).toEqual([]);
  });

  it("show a generic message when something unexpected fails", async () => {
    await signIn();
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    mocks.db = undefined;

    const result = await updateEnquiryStatusAction(
      IDLE_ACTION_STATE,
      form({ id: "6f1c1d5e-0c39-4d47-9f3e-1d2b3c4d5e6f", status: "new" })
    );

    expect(result).toEqual({ status: "error", message: "Something went wrong. Please try again." });
    expect(log).toHaveBeenCalledWith("[admin] Action failed", { name: "Error" });
  });
});
