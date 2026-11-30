const DAY_MS = 24 * 60 * 60 * 1000;

function toUtcTime(isoDate: string): number {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day);
}

function formatUtcDate(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

/** Calendar math on "YYYY-MM-DD" strings in UTC, so results never shift with the server or browser time zone. */
export function addDays(isoDate: string, days: number): string {
  return formatUtcDate(toUtcTime(isoDate) + days * DAY_MS);
}

export function nightsBetween(checkIn: string, checkOut: string): number {
  return Math.round((toUtcTime(checkOut) - toUtcTime(checkIn)) / DAY_MS);
}

/** Every night of a stay: from `start` up to, but not including, `end`. */
export function eachNight(start: string, end: string): string[] {
  const nights: string[] = [];
  for (let night = start; night < end; night = addDays(night, 1)) {
    nights.push(night);
  }
  return nights;
}

export function todayInTimeZone(timeZone: string, now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((entry) => entry.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

/** "2026-12-24" → "24 Dec 2026", independent of the viewer's time zone. */
export function formatDisplayDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(toUtcTime(isoDate)));
}

export function formatDateTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(date);
}

/** "2026-12-24" → "Dec 24, 2026" for the booking form; empty when no date is picked yet. */
export function formatPickerDate(isoDate: string | undefined): string {
  if (!isoDate) return "";
  return fromIsoDate(isoDate).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Local calendar date of a date-picker value. */
export function toIsoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/** Local midnight for a "YYYY-MM-DD" string, for date-picker matchers. */
export function fromIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}
