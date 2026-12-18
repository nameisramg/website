// Date and year formatting used across the site. All dates are formatted in UTC so a
// date written as 2026-12-07 never shifts a day in the visitor's time zone.

const EN_DASH = "–";

/** "2024 – Present" when there is no end year, otherwise "2022 – 2024". */
export function formatYears(start: number, end?: number): string {
  return `${start} ${EN_DASH} ${end ?? "Present"}`;
}

/** "Nov 2026" */
export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "7 December" */
export function formatDayMonth(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

/** "12 November 2026" */
export function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "2026-12-07", for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
