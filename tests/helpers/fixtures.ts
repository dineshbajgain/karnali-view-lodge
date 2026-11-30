import { rooms } from "@/../content/rooms";
import { LODGE_TIME_ZONE } from "@/lib/constants";
import { addDays, todayInTimeZone } from "@/lib/date-helpers";
import type { EnquiryRequest, Room } from "@/types";

/** 2026-12-01 11:45 in Kathmandu. */
export const FIXED_NOW = new Date("2026-12-01T06:00:00Z");
export const FIXED_TODAY = "2026-12-01";

export const TEST_SECRET = "test-session-secret-that-is-long-enough-123";

export function getRoom(slug: string): Room {
  const room = rooms.find((candidate) => candidate.slug === slug);
  if (!room) throw new Error(`Unknown test room ${slug}`);
  return room;
}

export function buildEnquiryInput(overrides: Partial<EnquiryRequest> = {}): EnquiryRequest {
  return {
    roomSlug: "deluxe-river-view",
    checkIn: "2026-12-10",
    checkOut: "2026-12-12",
    guests: 2,
    guestName: "Sita Sharma",
    guestPhone: "+977 980-1234567",
    locale: "en",
    ...overrides,
  };
}

/** Dates relative to the real current day, for code paths that read the clock themselves. */
export function upcomingStay(startInDays = 10, nights = 2) {
  const today = todayInTimeZone(LODGE_TIME_ZONE);
  const checkIn = addDays(today, startInDays);
  return { today, checkIn, checkOut: addDays(checkIn, nights) };
}
