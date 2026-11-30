import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/v1/enquiries/route";
import { resetServerEnvCache } from "@/server/env";
import { enquiryRateLimiter } from "@/server/rate-limit";
import { listEnquiries } from "@/server/services/enquiries";
import { notifyNewEnquiry } from "@/server/services/notifications";
import type { Database } from "@/types";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../helpers/db";
import { buildEnquiryInput, TEST_SECRET, upcomingStay } from "../helpers/fixtures";

const state = vi.hoisted(() => ({
  db: undefined as Database | undefined,
  afterCallbacks: [] as Array<() => unknown>,
}));

vi.mock("@/server/db/client", () => ({
  getDb: () => {
    if (!state.db) throw new Error("connect ECONNREFUSED");
    return state.db;
  },
}));
vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  after: (callback: () => unknown) => {
    state.afterCallbacks.push(callback);
  },
}));
vi.mock("@/server/services/notifications", () => ({
  notifyNewEnquiry: vi.fn(async () => true),
}));

let testDb: TestDatabase;
const stay = upcomingStay();

function postEnquiry(body: unknown, ip = "203.0.113.10") {
  return POST(
    new Request("http://localhost/api/v1/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Forwarded-For": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );
}

const validBody = () =>
  buildEnquiryInput({ checkIn: stay.checkIn, checkOut: stay.checkOut });

beforeAll(async () => {
  testDb = await createTestDatabase();
});
beforeEach(async () => {
  vi.stubEnv("DATABASE_URL", "postgres://kvl@localhost/kvl");
  vi.stubEnv("SESSION_SECRET", TEST_SECRET);
  vi.stubEnv("RESEND_API_KEY", "");
  resetServerEnvCache();
  enquiryRateLimiter.reset();
  state.db = testDb.db;
  state.afterCallbacks = [];
  vi.mocked(notifyNewEnquiry).mockClear();
  await testDb.reset();
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});
afterAll(() => testDb.close());

describe("POST /api/v1/enquiries", () => {
  it("stores the enquiry, returns a receipt and notifies after responding", async () => {
    const response = await postEnquiry(validBody());

    expect(response.status).toBe(201);
    const { data } = await response.json();
    expect(data).toMatchObject({ nights: 2, totalPrice: 7000, currency: "NPR" });
    expect(data.reference).toMatch(/^KV-[A-Z2-9]{6}$/);

    const [stored] = await listEnquiries(testDb.db);
    expect(stored.reference).toBe(data.reference);

    expect(notifyNewEnquiry).not.toHaveBeenCalled();
    await Promise.all(state.afterCallbacks.map((callback) => callback()));
    expect(notifyNewEnquiry).toHaveBeenCalledWith(
      expect.objectContaining({ reference: data.reference }),
      null
    );
  });

  it("rejects malformed JSON", async () => {
    const response = await postEnquiry("{not json");
    expect(response.status).toBe(400);
    expect((await response.json()).error.code).toBe("INVALID_JSON");
  });

  it("returns field errors for invalid input", async () => {
    const response = await postEnquiry({ ...validBody(), guestPhone: "12" });

    expect(response.status).toBe(400);
    const { error } = await response.json();
    expect(error.code).toBe("VALIDATION_ERROR");
    expect(error.fields.guestPhone).toBe("Please enter a valid phone number.");
  });

  it("returns 404 for unknown rooms", async () => {
    const response = await postEnquiry({ ...validBody(), roomSlug: "penthouse" });
    expect(response.status).toBe(404);
  });

  it("returns 409 with the clashing nights when the room is booked", async () => {
    await insertEnquiry(testDb.db, {
      status: "confirmed",
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
    });

    const response = await postEnquiry(validBody());

    expect(response.status).toBe(409);
    const { error } = await response.json();
    expect(error.code).toBe("UNAVAILABLE");
    expect(error.unavailableDates).toHaveLength(2);
  });

  it("rate-limits repeated submissions per client", async () => {
    for (let attempt = 0; attempt < 5; attempt += 1) {
      await postEnquiry({ ...validBody(), roomSlug: "penthouse" });
    }

    const limited = await postEnquiry(validBody());
    expect(limited.status).toBe(429);
    expect(Number(limited.headers.get("Retry-After"))).toBeGreaterThan(0);
    expect((await postEnquiry(validBody(), "198.51.100.20")).status).toBe(201);
  });

  it("hides unexpected failures behind a generic 500", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    state.db = undefined;

    const response = await postEnquiry(validBody());

    expect(response.status).toBe(500);
    expect((await response.json()).error.code).toBe("INTERNAL_ERROR");
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/Sita|980/);
  });
});
