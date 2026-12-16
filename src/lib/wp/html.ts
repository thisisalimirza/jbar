// Small helpers for reading WordPress/Elementor rendered HTML without a DOM library.

const NAMED: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "\u2013", mdash: "\u2014",
  hellip: "\u2026", rsquo: "\u2019", lsquo: "\u2018", rdquo: "\u201d", ldquo: "\u201c", middot: "\u00b7",
};

export function decodeEntities(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m);
}

/** Plain text of an HTML fragment. <br> becomes a newline. */
export function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .replace(/<img\b[^>]*\balt="([^"]*)"[^>]*>/gi, " $1 ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|ul|ol|figure|blockquote)>/gi, "\n")
      .replace(/<[^>]+>/g, ""),
  )
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function attr(tag: string, name: string): string {
  const m = tag.match(new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)')`, "i"));
  return m ? decodeEntities(m[1] ?? m[2] ?? "") : "";
}

export function extractLinks(html: string) {
  const out: { href: string; text: string }[] = [];
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    out.push({ href: attr(m[1], "href"), text: htmlToText(m[2]).replace(/\n/g, " ").trim() });
  }
  return out;
}

export function extractImages(html: string) {
  const out: { src: string; alt: string }[] = [];
  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    const src = attr(m[1], "src");
    if (!src || /s\.w\.org\/images\/core\/emoji/.test(src)) continue;
    out.push({ src, alt: attr(m[1], "alt") });
  }
  return out;
}

export type HtmlBlock = {
  /** Elementor widget type, e.g. "text-editor", "image", "button", "image-gallery", "heading". */
  type: string;
  html: string;
  text: string;
  links: { href: string; text: string }[];
  images: { src: string; alt: string }[];
};

/**
 * Split Elementor rendered content into widgets in document order.
 * Each widget opens with <div ... data-widget_type="name.default">. We slice from
 * one widget start to the next, which is enough to read each widget's content.
 */
export function elementorWidgets(html: string): HtmlBlock[] {
  const starts: { index: number; type: string }[] = [];
  for (const m of html.matchAll(/<div\b[^>]*\bdata-widget_type="([^"]+)"[^>]*>/gi)) {
    starts.push({ index: m.index ?? 0, type: m[1].replace(/\.default$/, "") });
  }
  if (!starts.length) {
    // Not Elementor: treat the whole page as one block.
    return [{ type: "content", html, text: htmlToText(html), links: extractLinks(html), images: extractImages(html) }];
  }
  return starts.map((s, i) => {
    const end = i + 1 < starts.length ? starts[i + 1].index : html.length;
    const chunk = html.slice(s.index, end);
    return { type: s.type, html: chunk, text: htmlToText(chunk), links: extractLinks(chunk), images: extractImages(chunk) };
  });
}

/** Images inside a WordPress [gallery] / Elementor image gallery, in display order (full-size link targets). */
export function galleryImages(html: string): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/<dl\b[^>]*class=['"][^'"]*gallery-item[^'"]*['"][\s\S]*?<\/dl>/gi)) {
    const a = m[0].match(/<a\b[^>]*href=['"]([^'"]+)['"]/i);
    const img = m[0].match(/<img\b[^>]*src=['"]([^'"]+)['"]/i);
    const url = a?.[1] ?? img?.[1];
    if (url) out.push(decodeEntities(url));
  }
  return out;
}

/** Paragraphs (<p>) of an HTML fragment as plain text, in order. */
export function paragraphs(html: string): string[] {
  return [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => htmlToText(m[1]).replace(/\n/g, " ").trim()).filter(Boolean);
}

/** List items (<li>) that are not just wrappers around nested lists. */
export function listItems(html: string): { text: string; links: { href: string; text: string }[] }[] {
  const out: { text: string; links: { href: string; text: string }[] }[] = [];
  for (const m of html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)) {
    const inner = m[1].replace(/<ul\b[\s\S]*<\/ul>/gi, "");
    const text = htmlToText(inner).replace(/\n/g, " ").trim();
    if (text) out.push({ text, links: extractLinks(inner) });
  }
  return out;
}
