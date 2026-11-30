import { BOOKING_LIMITS, ENQUIRY_ERROR_OUTCOMES, SITE_NAME } from "@/lib/constants";
import { addDays } from "@/lib/date-helpers";
import type { ApiResult, BookingSummary, EnquiryOutcome, EnquiryReceipt } from "@/types";

export function normalizePhone(raw: string): string {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  return trimmed.startsWith("+") ? `+${digits}` : digits;
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.startsWith("+") ? phone.slice(1) : phone;
  return (
    /^\d+$/.test(digits) &&
    digits.length >= BOOKING_LIMITS.phoneMinDigits &&
    digits.length <= BOOKING_LIMITS.phoneMaxDigits
  );
}

export function toWhatsAppNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  return `https://wa.me/${toWhatsAppNumber(phoneNumber)}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppBookingMessage(summary: BookingSummary): string {
  const lines = [
    `Hello! I would like to book a room at ${SITE_NAME}.`,
    "",
    summary.reference ? `Booking reference: ${summary.reference}` : null,
    summary.guestName ? `Name: ${summary.guestName}` : null,
    `Room: ${summary.roomName}`,
    `Check-in: ${summary.checkIn}`,
    `Check-out: ${summary.checkOut}`,
    `Guests: ${summary.guests}`,
    `Nights: ${summary.nights}`,
    "",
    "Please confirm availability. Thank you!",
  ];
  return lines.filter((line) => line !== null).join("\n");
}

export function buildWhatsAppReplyMessage(guestName: string, reference: string): string {
  return `Namaste ${guestName}! This is ${SITE_NAME} about your booking enquiry ${reference}.`;
}

/** Latest allowed check-out: the first fully booked night after check-in (that morning the guest can still leave). */
export function findLatestCheckOut(
  checkIn: string,
  unavailableDates: readonly string[]
): string | null {
  let latest: string | null = null;
  for (const date of unavailableDates) {
    if (date > checkIn && (latest === null || date < latest)) latest = date;
  }
  return latest;
}

/** Keeps the chosen check-out if it still fits after check-in changes, otherwise defaults to one night. */
export function resolveCheckOut(
  checkIn: string,
  checkOut: string | undefined,
  unavailableDates: readonly string[]
): string {
  const latest = findLatestCheckOut(checkIn, unavailableDates);
  const fits =
    checkOut !== undefined && checkOut > checkIn && (latest === null || checkOut <= latest);
  return fits ? checkOut : addDays(checkIn, 1);
}

export function isCheckInUnavailable(
  date: string,
  today: string,
  unavailable: ReadonlySet<string>
): boolean {
  return date < today || unavailable.has(date);
}

export function isCheckOutUnavailable(
  date: string,
  checkIn: string | undefined,
  today: string,
  latestCheckOut: string | null
): boolean {
  const earliest = addDays(checkIn ?? today, 1);
  return date < earliest || (latestCheckOut !== null && date > latestCheckOut);
}

export function toEnquiryOutcome(result: ApiResult<EnquiryReceipt>): EnquiryOutcome {
  if (result.ok) return "sent";
  return ENQUIRY_ERROR_OUTCOMES[result.error.code] ?? "offline";
}

/** The form keeps guests on the page only for problems they can fix themselves. */
export function shouldOpenContactModal(outcome: EnquiryOutcome): boolean {
  return outcome !== "unavailable" && outcome !== "invalid";
}
