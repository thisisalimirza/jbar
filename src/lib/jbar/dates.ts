// Date helpers shared by the J Bar WordPress mapping.

export const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];
export const MONTH_ABBR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type ParsedDate = { year: number; month: number; day: number; weekday?: string };

const DATE_RE = new RegExp(
  `(?:(sunday|monday|tuesday|wednesday|thursday|friday|saturday)\\s*,?\\s+)?(${MONTHS.join("|")})\\s+(\\d{1,2})(?:st|nd|rd|th)?\\s*,?\\s+(\\d{4})`,
  "i",
);

/** Find "Friday, January 29, 2027" (weekday optional) in a string. */
export function findDate(s: string): (ParsedDate & { index: number; length: number }) | null {
  const m = s.match(DATE_RE);
  if (!m || m.index === undefined) return null;
  const month = MONTHS.indexOf(m[2].toLowerCase());
  const day = parseInt(m[3], 10);
  const year = parseInt(m[4], 10);
  if (month < 0 || day < 1 || day > 31) return null;
  const weekday = m[1] ? m[1][0].toUpperCase() + m[1].slice(1).toLowerCase() : undefined;
  return { year, month, day, weekday, index: m.index, length: m[0].length };
}

/** YYYY-MM-DD for a calendar date. */
export function isoDate(d: ParsedDate): string {
  return `${d.year}-${String(d.month + 1).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
}

/** Today's date (YYYY-MM-DD) in a time zone. */
export function todayIn(timeZone: string, now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

export function weekdayOf(d: ParsedDate): string {
  return DAYS[new Date(Date.UTC(d.year, d.month, d.day)).getUTCDay()];
}

/** "Friday, January 29, 2027" */
export function longDate(d: ParsedDate): string {
  const wd = d.weekday ?? weekdayOf(d);
  const mn = MONTHS[d.month][0].toUpperCase() + MONTHS[d.month].slice(1);
  return `${wd}, ${mn} ${d.day}, ${d.year}`;
}

/** "Jan 29" */
export function shortDate(d: ParsedDate): string {
  return `${MONTH_ABBR[d.month]} ${d.day}`;
}
