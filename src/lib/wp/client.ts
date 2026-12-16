// Generic, dependency-free client for a public WordPress REST API.
// Server-side only. Every request is cached by Next.js and revalidated on a timer
// (ISR), and tagged so an on-demand revalidate route can refresh it.
// Any failure (network, timeout, non-200, bad JSON) returns null so callers can
// fall back to their built-in content.

export type WpFetchOptions = {
  /** Seconds before cached content is refreshed. Default 600 (10 minutes). */
  revalidate?: number;
  /** Cache tags for on-demand revalidation. */
  tags?: string[];
  /** Abort slow responses so a hanging WP host never stalls a render. */
  timeoutMs?: number;
};

export const WP_TAG = "wordpress";

function base(siteUrl: string) {
  return siteUrl.replace(/\/+$/, "") + "/wp-json";
}

async function request(url: string, opts: WpFetchOptions): Promise<Response | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "*/*", "User-Agent": "brask-headless-wp/1.0" },
      next: { revalidate: opts.revalidate ?? 600, tags: [WP_TAG, ...(opts.tags ?? [])] },
      signal: AbortSignal.timeout(opts.timeoutMs ?? 8000),
    });
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  }
}

/** GET a REST route and parse JSON. Returns null on any failure. */
export async function wpGet<T = unknown>(siteUrl: string, route: string, opts: WpFetchOptions = {}): Promise<T | null> {
  const res = await request(base(siteUrl) + route, opts);
  if (!res) return null;
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export type WpRendered = { rendered: string; protected?: boolean };
export type WpPage = {
  id: number;
  slug: string;
  modified: string;
  link: string;
  title: WpRendered;
  content: WpRendered;
  featured_media?: number;
};

/** Fetch one published page by slug. */
export async function wpPageBySlug(siteUrl: string, slug: string, opts: WpFetchOptions = {}): Promise<WpPage | null> {
  const pages = await wpGet<WpPage[]>(
    siteUrl,
    `/wp/v2/pages?slug=${encodeURIComponent(slug)}&_fields=id,slug,modified,link,title,content,featured_media`,
    opts,
  );
  return Array.isArray(pages) && pages.length ? pages[0] : null;
}

export type WpMedia = {
  id: number;
  slug: string;
  source_url: string;
  mime_type: string;
  date: string;
  post: number | null;
  alt_text?: string;
  title?: WpRendered;
};

/** List media items (optionally filtered by mime type or parent post). */
export async function wpMedia(
  siteUrl: string,
  filter: { mimeType?: string; parent?: number; perPage?: number } = {},
  opts: WpFetchOptions = {},
): Promise<WpMedia[] | null> {
  const q = new URLSearchParams({ per_page: String(filter.perPage ?? 100) });
  if (filter.mimeType) q.set("mime_type", filter.mimeType);
  if (filter.parent !== undefined) q.set("parent", String(filter.parent));
  const media = await wpGet<WpMedia[]>(siteUrl, `/wp/v2/media?${q}`, opts);
  return Array.isArray(media) ? media : null;
}

/** Download a binary file (e.g. a menu PDF) from the WP site, cached like REST calls. */
export async function wpDownload(url: string, opts: WpFetchOptions = {}): Promise<Uint8Array | null> {
  const res = await request(url, opts);
  if (!res) return null;
  try {
    return new Uint8Array(await res.arrayBuffer());
  } catch {
    return null;
  }
}
