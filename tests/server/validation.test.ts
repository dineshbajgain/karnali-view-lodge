import { describe, expect, it } from "vitest";
import { addDays } from "@/lib/date-helpers";
import { AppError } from "@/server/errors";
import {
  adminCredentialsSchema,
  enquiryFiltersSchema,
  loginSchema,
  roomBlockInputSchema,
  roomInventoryUpdateSchema,
} from "@/server/validation/admin";
import { assertValidStay, parseAvailabilityRange } from "@/server/validation/dates";
import { enquiryInputSchema } from "@/server/validation/enquiry";
import { parseOrThrow } from "@/server/validation/parse";
import { catchError } from "../helpers/assertions";
import { buildEnquiryInput, FIXED_TODAY } from "../helpers/fixtures";

function fieldErrors(fn: () => unknown) {
  const error = catchError(fn);
  if (!(error instanceof AppError)) throw error;
  return error.details.fields ?? {};
}

describe("enquiryInputSchema", () => {
  it("trims and normalizes guest input", () => {
    const parsed = parseOrThrow(enquiryInputSchema, {
      ...buildEnquiryInput(),
      guestName: "  Sita Sharma  ",
      message: "   ",
      locale: undefined,
    });

    expect(parsed.guestName).toBe("Sita Sharma");
    expect(parsed.guestPhone).toBe("+9779801234567");
    expect(parsed.message).toBeUndefined();
    expect(parsed.locale).toBe("en");
  });

  it("reports one message per invalid field", () => {
    const fields = fieldErrors(() =>
      parseOrThrow(enquiryInputSchema, {
        ...buildEnquiryInput(),
        guestPhone: "12",
        checkIn: "2026-02-30",
        guestName: "S",
      })
    );

    expect(fields.guestPhone).toBe("Please enter a valid phone number.");
    expect(fields.guestName).toBe("Please enter your name.");
    expect(fields.checkIn).toBeDefined();
  });

  it("rejects a filled-in honeypot", () => {
    const fields = fieldErrors(() =>
      parseOrThrow(enquiryInputSchema, { ...buildEnquiryInput(), website: "spam.example" })
    );
    expect(fields.website).toBeDefined();
  });

  it("uses an `input` key when the whole payload is wrong", () => {
    expect(fieldErrors(() => parseOrThrow(enquiryInputSchema, null))).toHaveProperty("input");
  });
});

describe("assertValidStay", () => {
  it("accepts stays within the booking window", () => {
    expect(() => assertValidStay(FIXED_TODAY, "2026-12-31", FIXED_TODAY)).not.toThrow();
    expect(() => assertValidStay("2027-12-01", "2027-12-03", FIXED_TODAY)).not.toThrow();
  });

  it("rejects past, empty, too-long and too-far-ahead stays", () => {
    expect(() => assertValidStay("2026-11-30", "2026-12-02", FIXED_TODAY)).toThrow(
      "Check-in date can't be in the past."
    );
    expect(() => assertValidStay("2026-12-05", "2026-12-05", FIXED_TODAY)).toThrow(
      "Check-out must be after check-in."
    );
    expect(() => assertValidStay(FIXED_TODAY, "2027-01-01", FIXED_TODAY)).toThrow(
      /limited to 30 nights/
    );
    expect(() => assertValidStay("2027-12-02", "2027-12-03", FIXED_TODAY)).toThrow(
      /365 days ahead/
    );
  });
});

describe("parseAvailabilityRange", () => {
  it("defaults to today plus the lookahead window", () => {
    expect(parseAvailabilityRange(new URLSearchParams(), FIXED_TODAY)).toEqual({
      start: FIXED_TODAY,
      end: addDays(FIXED_TODAY, 180),
    });
  });

  it("accepts explicit ranges", () => {
    const params = new URLSearchParams("from=2026-12-10&to=2026-12-20");
    expect(parseAvailabilityRange(params, FIXED_TODAY)).toEqual({
      start: "2026-12-10",
      end: "2026-12-20",
    });
  });

  it("rejects invalid, inverted and oversized ranges", () => {
    expect(() =>
      parseAvailabilityRange(new URLSearchParams("from=2026-13-01"), FIXED_TODAY)
    ).toThrow(AppError);
    expect(() =>
      parseAvailabilityRange(new URLSearchParams("from=2026-12-10&to=2026-12-10"), FIXED_TODAY)
    ).toThrow("`to` must be after `from`.");
    expect(() =>
      parseAvailabilityRange(new URLSearchParams("from=2026-12-01&to=2028-01-01"), FIXED_TODAY)
    ).toThrow(/can't exceed 366 days/);
  });
});

describe("admin schemas", () => {
  it("normalizes login emails", () => {
    expect(loginSchema.parse({ email: " Admin@Example.COM ", password: "x" }).email).toBe(
      "admin@example.com"
    );
  });

  it("requires strong admin passwords", () => {
    const result = adminCredentialsSchema.safeParse({ email: "a@example.com", password: "short" });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe("Use at least 12 characters.");
  });

  it("coerces form values for room settings and blocks", () => {
    expect(
      roomInventoryUpdateSchema.parse({ slug: "deluxe-river-view", totalUnits: "3", isActive: true })
    ).toEqual({ slug: "deluxe-river-view", totalUnits: 3, isActive: true });
    expect(
      roomBlockInputSchema.parse({
        roomSlug: "deluxe-river-view",
        startDate: "2026-12-10",
        endDate: "2026-12-11",
        units: "2",
        reason: "",
      })
    ).toEqual({
      roomSlug: "deluxe-river-view",
      startDate: "2026-12-10",
      endDate: "2026-12-11",
      units: 2,
      reason: undefined,
    });
  });

  it("rejects blocks that end before they start", () => {
    const result = roomBlockInputSchema.safeParse({
      roomSlug: "deluxe-river-view",
      startDate: "2026-12-10",
      endDate: "2026-12-10",
      units: 1,
    });
    expect(result.error?.issues[0].path).toEqual(["endDate"]);
  });

  it("ignores unknown enquiry filters instead of failing the page", () => {
    expect(enquiryFiltersSchema.parse({ status: "bogus", query: "   " })).toEqual({
      status: undefined,
      query: undefined,
    });
    expect(enquiryFiltersSchema.parse({ status: "new", query: " KV-7H " })).toEqual({
      status: "new",
      query: "KV-7H",
    });
  });
});
