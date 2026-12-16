// Parses J Bar's opening-hours line from the WordPress Home page, e.g.
// "Open Tues-Fri 11-9 and Sat 3-9", and formats it the way the redesigned site shows hours.

const DAY: Record<string, string> = {
  sun: "Sun", sunday: "Sun", mon: "Mon", monday: "Mon", tue: "Tue", tues: "Tue", tuesday: "Tue",
  wed: "Wed", wednesday: "Wed", thu: "Thu", thur: "Thu", thurs: "Thu", thursday: "Thu",
  fri: "Fri", friday: "Fri", sat: "Sat", saturday: "Sat",
};
const FULL: Record<string, string> = { Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday" };
const ORDER = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export type HoursPart = { days: string; from: string; to: string };

function hour(h: string, meridiem: string | undefined, fallback: string): string {
  const [hh, mm] = h.split(":");
  const ap = (meridiem ?? fallback).toLowerCase();
  return mm && mm !== "00" ? `${parseInt(hh, 10)}:${mm}${ap}` : `${parseInt(hh, 10)}${ap}`;
}

/** Returns parsed parts, or null if the line doesn't look like hours. */
export function parseHoursLine(line: string): HoursPart[] | null {
  const parts: HoursPart[] = [];
  const re = /([a-z]+)\s*(?:[\-\u2013\u2014]|to|through)\s*([a-z]+)\s+(\d{1,2}(?::\d{2})?)\s*(am|pm)?\s*(?:[\-\u2013\u2014]|to)\s*(\d{1,2}(?::\d{2})?)\s*(am|pm)?|([a-z]+)\s+(\d{1,2}(?::\d{2})?)\s*(am|pm)?\s*(?:[\-\u2013\u2014]|to)\s*(\d{1,2}(?::\d{2})?)\s*(am|pm)?/gi;
  for (const m of line.matchAll(re)) {
    if (m[1]) {
      const a = DAY[m[1].toLowerCase()], b = DAY[m[2].toLowerCase()];
      if (!a || !b) continue;
      // Closing time is evening unless stated; opening time before noon is am, otherwise pm.
      const to = hour(m[5], m[6], "pm");
      const from = hour(m[3], m[4], parseInt(m[3], 10) >= 11 && parseInt(m[3], 10) !== 12 ? "am" : parseInt(m[3], 10) === 12 ? "pm" : "pm");
      parts.push({ days: `${a} – ${b}`, from, to });
    } else if (m[7]) {
      const a = DAY[m[7].toLowerCase()];
      if (!a) continue;
      const to = hour(m[10], m[11], "pm");
      const from = hour(m[8], m[9], "pm");
      parts.push({ days: a, from, to });
    }
  }
  return parts.length ? parts : null;
}

function closedDays(parts: HoursPart[]): string | null {
  const open = new Set<string>();
  for (const p of parts) {
    const [a, b] = p.days.split(" – ");
    const i = ORDER.indexOf(a), j = ORDER.indexOf(b ?? a);
    if (i < 0 || j < 0) return null;
    for (let k = i; ; k = (k + 1) % 7) { open.add(ORDER[k]); if (k === j) break; }
  }
  const closed = ORDER.filter((d) => !open.has(d));
  if (!closed.length) return null;
  // Group consecutive closed days (week order starting Monday).
  const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const idx = week.map((d, i) => (closed.includes(d) ? i : -1)).filter((i) => i >= 0);
  const runs: string[][] = [];
  for (const i of idx) {
    const last = runs[runs.length - 1];
    if (last && week.indexOf(last[last.length - 1]) === i - 1) last.push(week[i]);
    else runs.push([week[i]]);
  }
  // Sun + Mon are consecutive across the week boundary.
  if (runs.length > 1 && runs[0][0] === "Mon" && runs[runs.length - 1].at(-1) === "Sun") {
    const first = runs.shift()!;
    runs[runs.length - 1] = [...runs[runs.length - 1], ...first];
  }
  return runs.map((r) => (r.length > 1 ? `${r[0]} – ${r[r.length - 1]}` : r[0])).join(", ") + " · Closed";
}

export type HoursView = {
  /** Footer lines, e.g. ["Tue – Fri · 11am – 9pm", "Saturday · 3pm – 9pm", "Sun – Mon · Closed"] */
  footerLines: string[];
  /** Home card line, e.g. "Tue – Fri 11am – 9pm · Sat 3 – 9pm" */
  homeLine: string;
};

export function formatHours(parts: HoursPart[]): HoursView {
  const footerLines = parts.map((p) => {
    const days = p.days.includes(" – ") ? p.days : FULL[p.days] ?? p.days;
    return `${days} · ${p.from} – ${p.to}`;
  });
  const closed = closedDays(parts);
  if (closed) footerLines.push(closed);
  const homeLine = parts
    .map((p, i) => {
      const days = p.days;
      const from = i > 0 ? p.from.replace(/pm|am/, "").trim() : p.from;
      return `${days} ${from} – ${p.to}`;
    })
    .join(" · ");
  return { footerLines, homeLine };
}

/** Find the hours line in Home page widgets text (a line starting with "Open"). */
export function findHoursLine(texts: string[]): string | null {
  for (const t of texts) {
    for (const line of t.split("\n")) {
      if (/^open\b/i.test(line.trim()) && /\d/.test(line)) return line.trim();
    }
  }
  return null;
}

/** Find the dome's hours line ("Event Based Hours"). */
export function findDomeHoursLine(texts: string[]): string | null {
  for (const t of texts) {
    for (const line of t.split("\n")) {
      if (/event[- ]based hours/i.test(line)) return line.trim();
    }
  }
  return null;
}
