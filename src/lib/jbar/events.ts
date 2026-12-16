// Maps J Bar's WordPress Events page (Elementor layout, no events plugin) to the
// event cards used by the redesigned site.
//
// Observed structure of https://jbaratcolt.com/events/ (page id 86), Dec 16 2026:
//   [image linked to tickets] [text: title, date, time lines, description] [button: Buy Tickets]
//   ... "Upcoming Events" heading, then a list: "Saturday, December 12, 2026 - Dueling Pianos - Buy Tickets"
// The parser is deliberately tolerant: it keys on dates, ticket links and the
// "Upcoming Events" heading rather than on Elementor ids, so small edits by J Bar
// keep working. Anything it cannot read is left to the caller's fallback.

import { elementorWidgets, paragraphs, listItems, type HtmlBlock } from "../wp/html";
import { findDate, isoDate, longDate, shortDate, weekdayOf, todayIn, type ParsedDate } from "./dates";

export type WpEvent = {
  /** YYYY-MM-DD */
  iso: string;
  /** "Friday, January 29, 2027" */
  date: string;
  /** "Jan 29" */
  short: string;
  weekday: string;
  title: string;
  /** e.g. "Doors 5:00 pm · Show 7:00 pm – 10:30 pm" or "7:00 pm – 10:30 pm" */
  time: string;
  description: string;
  tickets: string;
  image?: string;
  /** true when the event has a full detail block on the WP page */
  detailed: boolean;
};

const TICKET_HOSTS = /(buytickets\.at|tickettailor\.com|eventbrite\.|venmo\.com|evenue\.net|ticketmaster\.|dice\.fm|ticketleap)/i;

function cleanTitle(s: string): string {
  return s
    .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "")
    .replace(/\s+/g, " ")
    .replace(/^[\s\-–—:|]+|[\s\-–—:|]+$/g, "")
    .trim();
}

function normTime(s: string): string {
  return s
    .replace(/(\d)\s*(am|pm)\b/gi, (_, d, ap) => `${d} ${ap.toLowerCase()}`)
    .replace(/\s*[–—-]\s*/g, " – ")
    .replace(/\s+/g, " ")
    .trim();
}

function isTicket(href: string) {
  return /^https?:/i.test(href) && TICKET_HOSTS.test(href);
}

/** Detail blocks: an image and/or a text block that contains a date, followed by a ticket button. */
function parseDetailBlocks(blocks: HtmlBlock[]): WpEvent[] {
  const out: WpEvent[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type !== "text-editor" && b.type !== "content") continue;
    if (/upcoming events/i.test(b.text)) continue;
    const lines = b.text.split("\n").map((l) => l.trim()).filter(Boolean);
    const dateIdx = lines.findIndex((l) => findDate(l) && l.length < 60);
    if (dateIdx < 0) continue;
    const d = findDate(lines[dateIdx])!;

    // Title: the nearest non-date line above the date, else the date line itself minus the date.
    let title = "";
    for (let k = dateIdx - 1; k >= 0; k--) {
      const t = cleanTitle(lines[k]);
      if (t) { title = t; break; }
    }
    if (!title) title = cleanTitle(lines[dateIdx].replace(lines[dateIdx].slice(d.index, d.index + d.length), ""));

    // Time lines: short lines after the date that mention a time.
    const timeLines: string[] = [];
    let j = dateIdx + 1;
    for (; j < lines.length; j++) {
      const l = lines[j];
      if (l.length <= 80 && /\d\s*(am|pm)?\b/i.test(l) && /(am|pm|doors|show|start)/i.test(l)) timeLines.push(l);
      else break;
    }
    const range = timeLines.find((l) => /\d\s*(am|pm)?\s*[–—-]\s*\d/i.test(l));
    const doors = timeLines.find((l) => /doors/i.test(l));
    let time = range ? normTime(range) : timeLines[0] ? normTime(timeLines[0]) : "";
    if (doors && range) {
      const dm = doors.match(/(\d{1,2}(?::\d{2})?)\s*(am|pm)?/i);
      if (dm) {
        const ap = dm[2] ?? (range.match(/(am|pm)/i)?.[1] ?? "pm");
        const dt = dm[1].includes(":") ? dm[1] : `${dm[1]}:00`;
        time = `Doors ${dt} ${ap.toLowerCase()} · Show ${normTime(range)}`;
      }
    }

    // Description: first paragraph after the header lines.
    const paras = paragraphs(b.html).map((p) => cleanTitle(p.replace(/^[\p{Extended_Pictographic}\uFE0F\s]+/u, "")));
    const description =
      paras.find((p) => p.length > 80 && !findDate(p.slice(0, 40)) && !/brought to you by/i.test(p)) ?? "";

    // Tickets: button after the text, or a link on the preceding image.
    let tickets = "";
    for (let k = i + 1; k < Math.min(blocks.length, i + 4); k++) {
      const l = blocks[k].links.find((x) => isTicket(x.href));
      if (l) { tickets = l.href; break; }
      if (blocks[k].type === "text-editor" && findDate(blocks[k].text)) break;
    }
    if (!tickets) {
      for (let k = i - 1; k >= Math.max(0, i - 2); k--) {
        const l = blocks[k].links.find((x) => isTicket(x.href));
        if (l) { tickets = l.href; break; }
      }
    }
    const imgBlock = blocks[i - 1]?.images?.length ? blocks[i - 1] : undefined;

    out.push({
      iso: isoDate(d),
      date: longDate(d),
      short: shortDate(d),
      weekday: d.weekday ?? weekdayOf(d),
      title,
      time,
      description,
      tickets,
      image: imgBlock?.images[0]?.src,
      detailed: true,
    });
  }
  return out;
}

/** The "Upcoming Events" list. */
function parseUpcomingList(blocks: HtmlBlock[]): WpEvent[] {
  const out: WpEvent[] = [];
  for (const b of blocks) {
    if (!/upcoming events/i.test(b.text)) continue;
    const items = listItems(b.html);
    const rows = items.length ? items : b.text.split("\n").slice(1).map((t) => ({ text: t, links: [] as { href: string; text: string }[] }));
    for (const row of rows) {
      const d = findDate(row.text);
      if (!d) continue;
      let rest = row.text.slice(d.index + d.length);
      rest = rest.replace(/buy tickets.*$/i, "");
      const title = cleanTitle(rest) || "Event";
      const link = row.links.find((l) => isTicket(l.href)) ?? row.links.find((l) => /^https?:/i.test(l.href));
      const pd: ParsedDate = d;
      out.push({
        iso: isoDate(pd),
        date: longDate(pd),
        short: shortDate(pd),
        weekday: pd.weekday ?? weekdayOf(pd),
        title,
        time: "",
        description: "",
        tickets: (link?.href ?? "").replace(/^Https:/, "https:"),
        detailed: false,
      });
    }
  }
  return out;
}

/**
 * All events on the WP Events page, merged by date, sorted ascending.
 * Detail blocks win over list rows for the same date; list rows fill in ticket links.
 */
export function parseEventsPage(html: string): WpEvent[] {
  const blocks = elementorWidgets(html);
  const details = parseDetailBlocks(blocks);
  const list = parseUpcomingList(blocks);
  const byDate = new Map<string, WpEvent>();
  for (const e of list) byDate.set(e.iso, e);
  for (const e of details) {
    const prev = byDate.get(e.iso);
    byDate.set(e.iso, { ...e, tickets: (e.tickets || prev?.tickets || "").replace(/^Https:/, "https:") });
  }
  return [...byDate.values()].sort((a, b) => a.iso.localeCompare(b.iso));
}

/** Drop events before today (venue-local date). Events happening today stay. */
export function upcomingOnly(events: WpEvent[], timeZone = "America/New_York", now = new Date()): WpEvent[] {
  const today = todayIn(timeZone, now);
  return events.filter((e) => e.iso >= today);
}
