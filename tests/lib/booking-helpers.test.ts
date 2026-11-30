import { describe, expect, it } from "vitest";
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppReplyMessage,
  buildWhatsAppUrl,
  findLatestCheckOut,
  isCheckInUnavailable,
  isCheckOutUnavailable,
  isValidPhone,
  normalizePhone,
  resolveCheckOut,
  shouldOpenContactModal,
  toEnquiryOutcome,
  toWhatsAppNumber,
} from "@/lib/booking-helpers";
import type { ClientErrorCode } from "@/types";

const summary = {
  roomName: "Deluxe River View",
  checkIn: "Dec 10, 2026",
  checkOut: "Dec 12, 2026",
  guests: 2,
  nights: 2,
};

describe("phone helpers", () => {
  it("normalizes formatting characters and keeps a leading plus", () => {
    expect(normalizePhone(" +977 (980) 123-4567 ")).toBe("+9779801234567");
    expect(normalizePhone("980-1234567")).toBe("9801234567");
  });

  it("validates digit counts", () => {
    expect(isValidPhone("+9779801234567")).toBe(true);
    expect(isValidPhone("9801234")).toBe(true);
    expect(isValidPhone("123456")).toBe(false);
    expect(isValidPhone("+1234567890123456")).toBe(false);
    expect(isValidPhone("+")).toBe(false);
  });

  it("builds wa.me links from any phone format", () => {
    expect(toWhatsAppNumber("+977 980-1234567")).toBe("9779801234567");
    expect(buildWhatsAppUrl("+977 980", "Hi & bye")).toBe(
      "https://wa.me/977980?text=Hi%20%26%20bye"
    );
  });
});

describe("WhatsApp messages", () => {
  it("includes the booking reference and guest name when the enquiry was saved", () => {
    const message = buildWhatsAppBookingMessage({
      ...summary,
      reference: "KV-7HQ2MX",
      guestName: "Sita",
    });
    expect(message).toContain("Booking reference: KV-7HQ2MX");
    expect(message).toContain("Name: Sita");
    expect(message).toContain("Room: Deluxe River View");
  });

  it("still produces the original message when the backend is unreachable", () => {
    const message = buildWhatsAppBookingMessage(summary);
    expect(message).not.toContain("Booking reference");
    expect(message).not.toContain("Name:");
    expect(message).toContain("Nights: 2");
    expect(message).not.toContain("null");
  });

  it("builds the admin reply message", () => {
    expect(buildWhatsAppReplyMessage("Sita", "KV-7HQ2MX")).toBe(
      "Namaste Sita! This is Karnali View Lodge about your booking enquiry KV-7HQ2MX."
    );
  });
});

describe("date picker rules", () => {
  const unavailable = ["2026-12-20", "2026-12-15", "2026-12-05"];

  it("finds the first fully booked night after check-in", () => {
    expect(findLatestCheckOut("2026-12-10", unavailable)).toBe("2026-12-15");
    expect(findLatestCheckOut("2026-12-21", unavailable)).toBeNull();
  });

  it("keeps a still-valid check-out and resets an invalid one", () => {
    expect(resolveCheckOut("2026-12-10", "2026-12-14", unavailable)).toBe("2026-12-14");
    expect(resolveCheckOut("2026-12-10", "2026-12-15", unavailable)).toBe("2026-12-15");
    expect(resolveCheckOut("2026-12-10", "2026-12-16", unavailable)).toBe("2026-12-11");
    expect(resolveCheckOut("2026-12-10", "2026-12-09", unavailable)).toBe("2026-12-11");
    expect(resolveCheckOut("2026-12-10", undefined, unavailable)).toBe("2026-12-11");
    expect(resolveCheckOut("2026-12-21", "2027-01-05", unavailable)).toBe("2027-01-05");
  });

  it("disables past and fully booked check-in dates", () => {
    const set = new Set(unavailable);
    expect(isCheckInUnavailable("2026-11-30", "2026-12-01", set)).toBe(true);
    expect(isCheckInUnavailable("2026-12-15", "2026-12-01", set)).toBe(true);
    expect(isCheckInUnavailable("2026-12-14", "2026-12-01", set)).toBe(false);
  });

  it("limits check-out to after check-in and up to the next booked night", () => {
    expect(isCheckOutUnavailable("2026-12-10", "2026-12-10", "2026-12-01", "2026-12-15")).toBe(
      true
    );
    expect(isCheckOutUnavailable("2026-12-15", "2026-12-10", "2026-12-01", "2026-12-15")).toBe(
      false
    );
    expect(isCheckOutUnavailable("2026-12-16", "2026-12-10", "2026-12-01", "2026-12-15")).toBe(
      true
    );
    expect(isCheckOutUnavailable("2026-12-01", undefined, "2026-12-01", null)).toBe(true);
    expect(isCheckOutUnavailable("2026-12-02", undefined, "2026-12-01", null)).toBe(false);
  });
});

describe("enquiry outcomes", () => {
  const failure = (code: ClientErrorCode) => ({ ok: false, error: { code, message: "x" } }) as const;

  it("maps API results to what the form should do", () => {
    const receipt = { reference: "KV-1", nights: 1, totalPrice: 1, currency: "NPR" };
    expect(toEnquiryOutcome({ ok: true, data: receipt })).toBe("sent");
    expect(toEnquiryOutcome(failure("UNAVAILABLE"))).toBe("unavailable");
    expect(toEnquiryOutcome(failure("VALIDATION_ERROR"))).toBe("invalid");
    expect(toEnquiryOutcome(failure("INVALID_DATES"))).toBe("invalid");
    expect(toEnquiryOutcome(failure("RATE_LIMITED"))).toBe("rate-limited");
    expect(toEnquiryOutcome(failure("INTERNAL_ERROR"))).toBe("offline");
    expect(toEnquiryOutcome(failure("NETWORK_ERROR"))).toBe("offline");
  });

  it("falls back to the contact modal unless the guest can fix the problem", () => {
    expect(shouldOpenContactModal("sent")).toBe(true);
    expect(shouldOpenContactModal("offline")).toBe(true);
    expect(shouldOpenContactModal("rate-limited")).toBe(true);
    expect(shouldOpenContactModal("unavailable")).toBe(false);
    expect(shouldOpenContactModal("invalid")).toBe(false);
  });
});
