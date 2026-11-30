import { NextRequest } from "next/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/v1/rooms/[slug]/availability/route";
import { RATE_LIMITS } from "@/server/constants";
import { availabilityRateLimiter } from "@/server/rate-limit";
import type { Database } from "@/types";
import { createTestDatabase, insertEnquiry, type TestDatabase } from "../helpers/db";
import { upcomingStay } from "../helpers/fixtures";

const state = vi.hoisted(() => ({ db: undefined as Database | undefined }));

vi.mock("@/server/db/client", () => ({ getDb: () => state.db }));

let testDb: TestDatabase;
const stay = upcomingStay();
const CLIENT_IP = "203.0.113.30";

function getAvailability(slug: string, search = "") {
  const request = new NextRequest(`http://localhost/api/v1/rooms/${slug}/availability${search}`, {
    headers: { "X-Forwarded-For": CLIENT_IP },
  });
  return GET(request, { params: Promise.resolve({ slug }) });
}

beforeAll(async () => {
  testDb = await createTestDatabase();
  state.db = testDb.db;
});
beforeEach(async () => {
  availabilityRateLimiter.reset();
  await testDb.reset();
});
afterAll(() => testDb.close());

describe("GET /api/v1/rooms/[slug]/availability", () => {
  it("returns fully booked nights for the requested range", async () => {
    await insertEnquiry(testDb.db, {
      status: "confirmed",
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
    });

    const response = await getAvailability(
      "deluxe-river-view",
      `?from=${stay.today}&to=${stay.checkOut}`
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("private, max-age=60");
    const { data } = await response.json();
    expect(data).toMatchObject({ roomSlug: "deluxe-river-view", start: stay.today, totalUnits: 1 });
    expect(data.unavailableDates).toHaveLength(2);
  });

  it("defaults the range to the coming months", async () => {
    const { data } = await (await getAvailability("deluxe-river-view")).json();
    expect(data.start).toBe(stay.today);
    expect(data.unavailableDates).toEqual([]);
  });

  it("returns 404 for unknown rooms and 400 for bad ranges", async () => {
    expect((await getAvailability("penthouse")).status).toBe(404);

    const response = await getAvailability("deluxe-river-view", "?from=2026-12-10&to=2026-12-01");
    expect(response.status).toBe(400);
    expect((await response.json()).error.code).toBe("INVALID_DATES");
  });

  it("rate-limits heavy polling", async () => {
    for (let request = 0; request < RATE_LIMITS.availability.limit; request += 1) {
      availabilityRateLimiter.check(CLIENT_IP);
    }
    expect((await getAvailability("deluxe-river-view")).status).toBe(429);
  });
});
