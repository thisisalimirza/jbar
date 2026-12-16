// Maps J Bar's menu PDFs (linked from the WordPress Menu page) to the menu
// sections used by the redesigned /menu page.
//
// Main menu PDF (Publisher export, two loose columns): item names are bold and
// usually start with "*"; descriptions follow in a regular face and end with the
// price. First Plates sit in the left column with the description on the next line;
// the other sections are in the right column on one line.
// Happy hour PDF (Google export): "Name ~ description price" lines under
// SHAREABLES and BEVERAGES headings.
// If the layout changes so that parsing yields too little, callers keep the
// built-in menu.

import { groupLines, type PdfTextItem } from "../wp/pdf";

export type MenuItem = { name: string; description?: string; price: string; note?: string };
export type MenuSection = { id: string; label: string; items: MenuItem[]; footer?: string; extras?: MenuItem[] };
export type HappyHour = {
  hours?: string;
  days?: string;
  shareables: MenuItem[];
  beverages: MenuItem[];
};

const SECTION_IDS: Record<string, string> = {
  "first plates": "first-plates",
  salads: "salads",
  sandwiches: "sandwiches",
  "the classics": "classics",
};
const SECTION_ORDER = ["first-plates", "salads", "sandwiches", "classics"];

function tidy(s: string): string {
  return s
    .replace(/\s+/g, " ")
    .replace(/\s+,/g, ",")
    .replace(/^[*\s]+/, "")
    .trim();
}

/** Capitalize the first letter only, keeping the rest as printed. */
function sentenceCase(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

/** Keep the PDF's own casing; only tidy spacing ("Brie L T" -> "Brie LT"). */
function titleCase(s: string): string {
  return s.replace(/\bL T\b/, "LT");
}

function splitPrice(s: string): { text: string; price?: string } {
  const m = s.match(/^(.*?)\s*\+?\$?(\d{1,3})\s*$/);
  if (!m || !m[1].trim()) return { text: s.trim() };
  return { text: m[1].trim().replace(/[,\s]+$/, ""), price: m[2] };
}

const isName = (it: PdfTextItem, nameFonts: Set<string>) => nameFonts.has(it.font);

export function parseMainMenu(items: PdfTextItem[]): MenuSection[] | null {
  const lines = groupLines(items);
  // Section headers: larger font, known labels.
  const headers = items
    .filter((it) => SECTION_IDS[it.str.toLowerCase().trim()])
    .map((it) => ({ id: SECTION_IDS[it.str.toLowerCase().trim()], label: it.str.trim(), x: it.x, x2: it.x + it.width, y: it.y }));
  if (headers.length < 2) return null;

  // Name font: the font used by items starting with "*".
  const starFonts = items.filter((it) => it.str.startsWith("*")).map((it) => it.font);
  const nameFonts = new Set(starFonts);
  if (!nameFonts.size) return null;

  // Column split: headers in the left part of the page vs the right.
  const pageRight = Math.max(...items.map((i) => i.x + i.width));
  const leftHeaders = headers.filter((h) => (h.x + h.x2) / 2 < pageRight * 0.35);
  const splitX = leftHeaders.length ? Math.max(...leftHeaders.map((h) => h.x2)) + 10 : -1;
  const columnOf = (x: number) => (x < splitX ? "L" : "R");

  const sections = new Map<string, MenuSection>();
  const order = new Map<MenuItem, number>();
  for (const h of headers) sections.set(h.id, { id: h.id, label: h.label, items: [] });

  type Entry = { name: string; desc: string[]; note?: string; column: string; y: number; section?: string };
  const entries: Entry[] = [];
  let extras: MenuItem[] | undefined;
  let sandwichFooter: string | undefined;
  let inAdditions = false;

  // Walk lines top to bottom; within a line, split items by column.
  for (const line of lines) {
    const text = line.text;
    if (/additions to your salads/i.test(text)) { inAdditions = true; continue; }
    if (inAdditions && /\*/.test(text) && line.items.every((i) => nameFonts.has(i.font))) {
      extras = [];
      for (const m of text.matchAll(/\*?\s*([A-Za-z][A-Za-z ']*?)\s+(\d{1,3})(?=\s|\*|$)/g)) {
        extras.push({ name: tidy(m[1]), price: `+$${m[2]}` });
      }
      inAdditions = false;
      continue;
    }
    if (/thoroughly cooking|allerg|notify your server/i.test(text)) continue;
    if (line.items.every((i) => headers.some((h) => h.label === i.str.trim()))) continue;

    // Split the line's items into column groups.
    const groups = new Map<string, PdfTextItem[]>();
    for (const it of line.items) {
      const c = columnOf(it.x);
      groups.set(c, [...(groups.get(c) ?? []), it]);
    }
    for (const [column, its] of groups) {
      if (/^served with/i.test(its.map((i) => i.str).join(" "))) { sandwichFooter = tidy(its.map((i) => i.str).join(" ")); continue; }
      const nameParts = its.filter((i) => isName(i, nameFonts)).map((i) => i.str);
      const descParts = its.filter((i) => !isName(i, nameFonts)).map((i) => i.str);
      const nameText = tidy(nameParts.join(" "));
      const descText = descParts.join(" ").trim();
      const startsItem = nameParts.some((n) => n.trim().startsWith("*")) || (nameText && !descText && !entries.length);

      if (nameText && (startsItem || descText)) {
        // Soup of the day has no star but is a bold name followed by a price.
        entries.push({ name: nameText, desc: descText ? [descText] : [], column, y: line.y });
        continue;
      }
      if (nameText && !descText) {
        // Bold continuation? Treat as a new item only if it looks like a name line.
        entries.push({ name: nameText, desc: [], column, y: line.y });
        continue;
      }
      if (!descText) continue;
      // Description / continuation line: attach to the nearest entry above in the same column.
      if (/^add\b/i.test(descText)) {
        const target = [...entries].reverse().find((e) => e.column === column);
        if (target) {
          const { text: t, price } = splitPrice(descText);
          target.note = price ? `${t} +$${price}` : t;
        }
        continue;
      }
      const above = entries.filter((e) => e.column === column && e.y >= line.y - 1).sort((a, b) => a.y - b.y)[0];
      const sameLine = entries.find((e) => e.column === column && Math.abs(e.y - line.y) <= 2.5);
      const target = sameLine ?? above;
      if (target) target.desc.push(descText);
    }
  }

  // Assign entries to sections: nearest header above in the same column (fall back to any column).
  for (const e of entries) {
    const col = e.column;
    const hs = headers.filter((h) => h.y >= e.y - 1);
    const same = hs.filter((h) => columnOf((h.x + h.x2) / 2) === col || (col === "L" ? (h.x + h.x2) / 2 < pageRight * 0.35 : (h.x + h.x2) / 2 >= pageRight * 0.35));
    const pick = (same.length ? same : hs).sort((a, b) => a.y - b.y)[0];
    if (!pick) continue;
    const desc = e.desc.join(" ");
    let { text, price } = splitPrice(desc);
    if (!price && /^\$?\d{1,3}$/.test(desc.trim())) { price = desc.trim().replace("$", ""); text = ""; }
    const nameOnly = !desc ? splitPrice(e.name) : { text: e.name, price: undefined };
    const item: MenuItem = {
      name: titleCase(tidy(nameOnly.text)),
      price: price ? `$${price}` : nameOnly.price ? `$${nameOnly.price}` : "",
    };
    if (text) item.description = tidy(text);
    if (e.note) item.note = e.note;
    if (!item.price) continue;
    sections.get(pick.id)?.items.push(item);
    order.set(item, e.y);
  }
  for (const s of sections.values()) s.items.sort((a, b) => (order.get(b) ?? 0) - (order.get(a) ?? 0));

  const out = SECTION_ORDER.map((id) => sections.get(id)).filter((s): s is MenuSection => !!s && s.items.length > 0);
  const sandwiches = out.find((s) => s.id === "sandwiches");
  if (sandwiches && sandwichFooter) sandwiches.footer = sandwichFooter;
  const salads = out.find((s) => s.id === "salads");
  if (salads && extras?.length) salads.extras = extras;
  const total = out.reduce((n, s) => n + s.items.length, 0);
  return total >= 10 ? out : null;
}

export function parseHappyHour(items: PdfTextItem[]): HappyHour | null {
  const lines = groupLines(items).map((l) => l.text);
  const res: HappyHour = { shareables: [], beverages: [] };
  let bucket: "shareables" | "beverages" | null = null;
  let pendingWine: string | null = null;
  for (const raw of lines) {
    const l = raw.trim();
    if (/^shareables$/i.test(l)) { bucket = "shareables"; continue; }
    if (/^beverages$/i.test(l)) { bucket = "beverages"; continue; }
    const hm = l.match(/(\d{1,2}:\d{2}\s*[AP]M)\s*[–-]\s*(\d{1,2}:\d{2}\s*[AP]M)/i);
    if (hm && !bucket) { res.hours = `${hm[1].toUpperCase().replace(/\s+/g, " ")} – ${hm[2].toUpperCase().replace(/\s+/g, " ")}`; continue; }
    if (/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b.*[–-]/i.test(l) && !bucket) { res.days = l.replace(/\s*[–-]\s*/g, " – "); continue; }
    if (!bucket) continue;
    if (/^j bar at colt$/i.test(l) || /huyshope/i.test(l)) break;
    if (pendingWine) {
      const sizes = [...l.matchAll(/(\d+)\s*oz\.?\s+(\d{1,3})/gi)];
      if (sizes.length) {
        for (const s of sizes) res.beverages.push({ name: `${pendingWine} — ${s[1]} oz`, description: pendingWineDesc, price: `$${s[2]}` });
        pendingWine = null;
        continue;
      }
    }
    const { text, price } = splitPrice(l);
    const [nameRaw, descRaw] = text.split(/\s*~\s*/);
    const name = tidy(nameRaw);
    const desc = descRaw ? sentenceCase(descRaw.split(/\s*,\s*/).map((p) => p.trim()).filter(Boolean).join(" · ")) : undefined;
    if (!price) {
      if (/^house wines?/i.test(name)) { pendingWine = "House Wine"; pendingWineDesc = desc; }
      continue;
    }
    const item: MenuItem = { name: /^ipa$/i.test(name) ? "IPA" : titleCase(name), price: `$${price}` };
    if (desc) item.description = titleCase(desc);
    res[bucket].push(item);
  }
  return res.shareables.length + res.beverages.length >= 4 ? res : null;
}
let pendingWineDesc: string | undefined;
