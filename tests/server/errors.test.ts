import { afterEach, describe, expect, it, vi } from "vitest";
import { AppError, describeError, toActionError } from "@/server/errors";

afterEach(() => vi.restoreAllMocks());

describe("AppError", () => {
  it("maps codes to HTTP statuses and serializes details", () => {
    const error = new AppError("UNAVAILABLE", "Full", { unavailableDates: ["2026-12-10"] });

    expect(error.status).toBe(409);
    expect(error.toBody()).toEqual({
      code: "UNAVAILABLE",
      message: "Full",
      unavailableDates: ["2026-12-10"],
    });
    expect(new AppError("RATE_LIMITED", "x").status).toBe(429);
    expect(new AppError("PAYLOAD_TOO_LARGE", "x").status).toBe(413);
  });
});

describe("describeError", () => {
  it("keeps only the error name and code, never the message", () => {
    const error = Object.assign(new Error("insert failed: Sita, +9779801234567"), { code: "23505" });
    expect(describeError(error)).toEqual({ name: "Error", code: "23505" });
  });

  it("reads the code from the cause, where Drizzle puts the driver error", () => {
    const cause = Object.assign(new Error("duplicate key"), { code: "23505" });
    expect(describeError(new Error("Failed query", { cause }))).toEqual({
      name: "Error",
      code: "23505",
    });
  });

  it("ignores non-string codes and non-errors", () => {
    expect(describeError(Object.assign(new TypeError("x"), { code: 42 }))).toEqual({
      name: "TypeError",
    });
    expect(describeError("boom")).toEqual({ name: "UnknownError" });
  });
});

describe("toActionError", () => {
  it("lists unavailable dates", () => {
    const error = new AppError("UNAVAILABLE", "Fully booked.", {
      unavailableDates: ["2026-12-10", "2026-12-11"],
    });
    expect(toActionError(error)).toEqual({
      status: "error",
      message: "Fully booked. (2026-12-10, 2026-12-11)",
    });
  });

  it("appends the first field error", () => {
    const error = new AppError("VALIDATION_ERROR", "Invalid.", {
      fields: { endDate: "The end date must be after the start date.", units: "Too many" },
    });
    expect(toActionError(error).message).toBe(
      "Invalid. The end date must be after the start date."
    );
    expect(toActionError(new AppError("NOT_FOUND", "Gone.")).message).toBe("Gone.");
  });

  it("returns a generic message and logs only a safe summary for unexpected errors", () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    const state = toActionError(new Error("connect to postgres://kvl:s3cret@db failed"));

    expect(state).toEqual({ status: "error", message: "Something went wrong. Please try again." });
    expect(log).toHaveBeenCalledWith("[admin] Action failed", { name: "Error" });
    expect(JSON.stringify(log.mock.calls)).not.toContain("s3cret");
  });
});
