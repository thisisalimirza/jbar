// J Bar content from their WordPress site (jbaratcolt.com), mapped onto the redesigned pages.
// Server-side only. Each getter returns WordPress content when it can be read and
// the launch content from ./fallback otherwise, field by field where sensible.

import { wpPageBySlug, wpDownload, wpMedia } from "@/lib/wp/client";
import { elementorWidgets, galleryImages } from "@/lib/wp/html";
import { pdfTextItems } from "@/lib/wp/pdf";
import { parseEventsPage, upcomingOnly, type WpEvent } from "@/lib/jbar/events";
import { parseMainMenu, parseHappyHour } from "@/lib/jbar/menu";
import { parseHoursLine, formatHours, findHoursLine, findDomeHoursLine } from "@/lib/jbar/hours";
import { MONTHS } from "@/lib/jbar/dates";
import {
  FALLBACK_MENU,
  FALLBACK_HAPPY_HOUR_SHAREABLES,
  FALLBACK_HAPPY_HOUR_BEVERAGES,
  FALLBACK_HAPPY_HOUR_BANNER,
  FALLBACK_GALLERY,
  GALLERY_BASE,
  FALLBACK_EVENT_CARDS,
  FALLBACK_SAVE_THE_DATES,
  FALLBACK_HOME_EVENTS,
  FALLBACK_HOURS,
  FALLBACK_DOME_HOURS,
  type MenuItem,
  type MenuSection,
  type GalleryPhoto,
} from "./fallback";

export const JBAR_WP = process.env.JBAR_WP_URL || "https://jbaratcolt.com";
/** Refresh WordPress content every 10 minutes (ISR). */
export const JBAR_REVALIDATE = 600;
const opts = { revalidate: JBAR_REVALIDATE, tags: ["jbar-wp"] };

const VENUE = "J Under the Dome";
const ADDRESS = "1 Sequassen St, Hartford, CT";

export type EventCard = {
  date: string;
  title: string;
  venue: string;
  address: string;
  time: string;
  description: string;
  price: string;
  tickets: string;
  featured: boolean;
};
export type HomeEvent = { date: string; day: string; title: string; venue: string; time: string; tickets: string };
export type EventsContent = {
  source: "wordpress" | "fallback";
  cards: EventCard[];
  home: HomeEvent[];
  saveTheDates: string[];
  saveTheDatesLabel: string;
};

async function wpEvents(): Promise<WpEvent[] | null> {
  const page = await wpPageBySlug(JBAR_WP, "events", opts);
  if (!page?.content?.rendered) return null;
  const all = parseEventsPage(page.content.rendered);
  if (!all.length) return null;
  return upcomingOnly(all);
}

function monthName(iso: string) {
  const m = MONTHS[parseInt(iso.slice(5, 7), 10) - 1];
  return m[0].toUpperCase() + m.slice(1);
}

export async function getEvents(): Promise<EventsContent> {
  const fallback: EventsContent = {
    source: "fallback",
    cards: FALLBACK_EVENT_CARDS,
    home: FALLBACK_HOME_EVENTS,
    saveTheDates: FALLBACK_SAVE_THE_DATES,
    saveTheDatesLabel: "Save the Dates — 2026",
  };
  const events = await wpEvents();
  // null = WP unreadable (fallback). [] = WP readable but nothing upcoming: show no stale events.
  if (events === null) return fallback;

  const cards: EventCard[] = events.map((e) => ({
    date: e.date,
    title: e.title,
    venue: VENUE,
    address: ADDRESS,
    time: e.time,
    description: e.description,
    price: e.tickets ? "Tickets required" : "",
    tickets: e.tickets,
    featured: false,
  }));
  cards.forEach((c, i) => (c.featured = i === 0));

  const home: HomeEvent[] = events.slice(0, 4).map((e) => ({
    date: e.short,
    day: e.weekday,
    title: e.title,
    venue: VENUE,
    time: e.time ? e.time.replace(/^Doors .*? · Show /, "") : "",
    tickets: e.tickets,
  }));

  // "Save the Dates": upcoming events that WP lists without a detail block.
  const later = events.filter((e) => !e.detailed);
  const saveTheDates = later.map((e) => `${monthName(e.iso)} ${parseInt(e.iso.slice(8), 10)}, ${e.iso.slice(0, 4)} — ${e.title}`);
  const years = [...new Set(later.map((e) => e.iso.slice(0, 4)))];
  return {
    source: "wordpress",
    cards,
    home,
    saveTheDates,
    saveTheDatesLabel: years.length ? `Save the Dates — ${years.join(" / ")}` : "Save the Dates",
  };
}

export type HoursContent = { footerLines: string[]; homeLine: string; dome: string };

export async function getHours(): Promise<HoursContent> {
  const fb = { ...FALLBACK_HOURS, dome: FALLBACK_DOME_HOURS };
  const page = await wpPageBySlug(JBAR_WP, "home", opts);
  if (!page?.content?.rendered) return fb;
  const texts = elementorWidgets(page.content.rendered).map((w) => w.text);
  const line = findHoursLine(texts);
  const parts = line ? parseHoursLine(line) : null;
  const view = parts ? formatHours(parts) : null;
  const domeLine = findDomeHoursLine(texts);
  return {
    footerLines: view?.footerLines ?? fb.footerLines,
    homeLine: view?.homeLine ?? fb.homeLine,
    dome: domeLine ? (/^event based hours$/i.test(domeLine) ? "Event-based hours" : domeLine) : fb.dome,
  };
}

export async function getGallery(): Promise<GalleryPhoto[]> {
  const page = await wpPageBySlug(JBAR_WP, "photo-gallery", opts);
  if (!page?.content?.rendered) return FALLBACK_GALLERY.map((p) => ({ ...p, src: GALLERY_BASE + p.src }));
  const urls = galleryImages(page.content.rendered);
  if (urls.length < 4) return FALLBACK_GALLERY.map((p) => ({ ...p, src: GALLERY_BASE + p.src }));
  const known = new Map(FALLBACK_GALLERY.map((p) => [p.src, p]));
  // Media library titles/alt for photos we haven't categorised.
  const media = await wpMedia(JBAR_WP, { mimeType: "image" }, opts);
  const photos = urls
    .filter((u) => /^https:\/\/jbaratcolt\.com\/wp-content\/uploads\//.test(u.replace(/^http:/, "https:")))
    .map((u) => {
      const url = u.replace(/^http:/, "https:");
      const file = decodeURIComponent(url.split("/").pop() ?? "");
      const k = known.get(file);
      if (k) return { src: url, alt: k.alt, category: k.category };
      const m = media?.find((x) => x.source_url === url);
      const alt = m?.alt_text?.trim() || `J Bar at Colt photo`;
      return { src: url, alt, category: "venue" };
    });
  // Photos already on the redesigned site keep the site's curated order (WP's gallery order
  // differs by one swap); photos newly added in WP follow, in WP order.
  const rank = new Map(FALLBACK_GALLERY.map((p, i) => [p.src, i]));
  const fileOf = (u: string) => decodeURIComponent(u.split("/").pop() ?? "");
  const knownPhotos = photos.filter((p) => rank.has(fileOf(p.src))).sort((a, b) => rank.get(fileOf(a.src))! - rank.get(fileOf(b.src))!);
  const newPhotos = photos.filter((p) => !rank.has(fileOf(p.src)));
  return [...knownPhotos, ...newPhotos];
}

export type MenuContent = {
  sections: MenuSection[];
  shareables: MenuItem[];
  beverages: MenuItem[];
  happyHourHours: string;
};

function happyHourLabel(days?: string, hours?: string, fallback = FALLBACK_HAPPY_HOUR_BANNER.hours) {
  if (!days || !hours) return fallback;
  return `${days} · ${hours}`;
}

export async function getMenu(): Promise<MenuContent> {
  const fb: MenuContent = {
    sections: FALLBACK_MENU,
    shareables: FALLBACK_HAPPY_HOUR_SHAREABLES,
    beverages: FALLBACK_HAPPY_HOUR_BEVERAGES,
    happyHourHours: FALLBACK_HAPPY_HOUR_BANNER.hours,
  };
  const page = await wpPageBySlug(JBAR_WP, "menu", opts);
  if (!page?.content?.rendered) return fb;
  const links = elementorWidgets(page.content.rendered).flatMap((w) => w.links);
  const pdfs = links.filter((l) => /\.pdf(\?|$)/i.test(l.href));
  const hhLink = pdfs.find((l) => /happy/i.test(l.text + " " + l.href));
  const mainLink = pdfs.find((l) => l !== hhLink && /menu/i.test(l.text + " " + l.href)) ?? pdfs.find((l) => l !== hhLink);

  let sections = fb.sections;
  if (mainLink) {
    const data = await wpDownload(mainLink.href, opts);
    const items = data ? await pdfTextItems(data) : null;
    const parsed = items ? parseMainMenu(items) : null;
    if (parsed) {
      // Keep the Happy Hour tab, which the page renders separately.
      sections = [...parsed, { id: "happy-hour", label: "Happy Hour", items: [] }];
    }
  }
  let shareables = fb.shareables;
  let beverages = fb.beverages;
  let happyHourHours = fb.happyHourHours;
  if (hhLink) {
    const data = await wpDownload(hhLink.href, opts);
    const items = data ? await pdfTextItems(data) : null;
    const parsed = items ? parseHappyHour(items) : null;
    if (parsed) {
      shareables = parsed.shareables;
      beverages = parsed.beverages;
      happyHourHours = happyHourLabel(parsed.days, parsed.hours);
    }
  }
  return { sections, shareables, beverages, happyHourHours };
}
