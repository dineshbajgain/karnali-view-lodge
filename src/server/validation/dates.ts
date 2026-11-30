import { z } from "zod";
import { AVAILABILITY_LOOKAHEAD_DAYS, BOOKING_LIMITS } from "@/lib/constants";
import { addDays, nightsBetween } from "@/lib/date-helpers";
import { AVAILABILITY_MAX_RANGE_DAYS } from "@/server/constants";
import { AppError } from "@/server/errors";
import type { DateRange } from "@/types";
import { parseOrThrow } from "./parse";

const availabilityQuerySchema = z.object({
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
});

export function assertValidStay(checkIn: string, checkOut: string, today: string): void {
  if (checkIn < today) {
    throw invalidDates("Check-in date can't be in the past.");
  }
  if (checkOut <= checkIn) {
    throw invalidDates("Check-out must be after check-in.");
  }
  if (nightsBetween(checkIn, checkOut) > BOOKING_LIMITS.maxNights) {
    throw invalidDates(
      `Online enquiries are limited to ${BOOKING_LIMITS.maxNights} nights. Please call us for longer stays.`
    );
  }
  if (checkIn > addDays(today, BOOKING_LIMITS.advanceDays)) {
    throw invalidDates(
      `We take enquiries up to ${BOOKING_LIMITS.advanceDays} days ahead.`
    );
  }
}

export function parseAvailabilityRange(
  searchParams: URLSearchParams,
  today: string
): DateRange {
  const query = parseOrThrow(availabilityQuerySchema, {
    from: searchParams.get("from") ?? undefined,
    to: searchParams.get("to") ?? undefined,
  });
  const start = query.from ?? today;
  const end = query.to ?? addDays(start, AVAILABILITY_LOOKAHEAD_DAYS);

  if (end <= start) throw invalidDates("`to` must be after `from`.");
  if (nightsBetween(start, end) > AVAILABILITY_MAX_RANGE_DAYS) {
    throw invalidDates(`The range can't exceed ${AVAILABILITY_MAX_RANGE_DAYS} days.`);
  }
  return { start, end };
}

function invalidDates(message: string) {
  return new AppError("INVALID_DATES", message);
}
