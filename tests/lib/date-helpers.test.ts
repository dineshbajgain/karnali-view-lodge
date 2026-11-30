import { describe, expect, it } from "vitest";
import {
  addDays,
  eachNight,
  formatDateTime,
  formatDisplayDate,
  formatPickerDate,
  fromIsoDate,
  nightsBetween,
  toIsoDate,
  todayInTimeZone,
} from "@/lib/date-helpers";

describe("date helpers", () => {
  it("adds days across month, year and leap-day boundaries", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("counts nights between dates", () => {
    expect(nightsBetween("2026-12-10", "2026-12-12")).toBe(2);
    expect(nightsBetween("2026-12-31", "2027-01-02")).toBe(2);
    expect(nightsBetween("2026-12-10", "2026-12-10")).toBe(0);
  });

  it("lists each night of a stay, excluding the check-out day", () => {
    expect(eachNight("2026-12-30", "2027-01-02")).toEqual([
      "2026-12-30",
      "2026-12-31",
      "2027-01-01",
    ]);
    expect(eachNight("2026-12-10", "2026-12-10")).toEqual([]);
  });

  it("returns today's date in the lodge time zone, not UTC", () => {
    const lateEveningUtc = new Date("2026-12-01T20:00:00Z");
    expect(todayInTimeZone("Asia/Kathmandu", lateEveningUtc)).toBe("2026-12-02");
    expect(todayInTimeZone("UTC", lateEveningUtc)).toBe("2026-12-01");
  });

  it("round-trips local picker dates", () => {
    const date = fromIsoDate("2026-12-24");
    expect(date.getDate()).toBe(24);
    expect(toIsoDate(date)).toBe("2026-12-24");
  });

  it("formats dates for display", () => {
    expect(formatDisplayDate("2026-12-24")).toBe("24 Dec 2026");
    expect(formatPickerDate("2026-12-24")).toBe("Dec 24, 2026");
    expect(formatPickerDate(undefined)).toBe("");
    expect(formatDateTime(new Date("2026-12-01T06:00:00Z"), "Asia/Kathmandu")).toContain(
      "1 Dec 2026"
    );
  });
});
