/**
 * Seeds Sanity with the site's built-in content and moves the photos off WordPress into Sanity.
 * Safe to run again: it replaces the same documents by id and reuses uploaded photos.
 *
 *   npx sanity login            # once, as ali@braskgroup.com
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=<id> npx sanity exec scripts/seed.ts --with-user-token
 *
 * Uses your own CLI login. No token is stored in the repo or on Vercel.
 */
import { getCliClient } from "sanity/cli";
import { FALLBACK } from "../src/content/fallback";
import { editorConfig } from "../src/editor.config";

const client = getCliClient({ apiVersion: "2025-01-01" });
const key = () => Math.random().toString(36).slice(2, 10);
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const uploaded = new Map<string, string>();
async function asset(url: string) {
  if (uploaded.has(url)) return uploaded.get(url)!;
  const filename = url.split("/").pop()!;
  const existing = await client.fetch<string | null>(`*[_type == "sanity.imageAsset" && originalFilename == $f][0]._id`, { f: filename });
  if (existing) {
    uploaded.set(url, existing);
    return existing;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not download ${url}: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const doc = await client.assets.upload("image", buf, { filename, source: { name: "wordpress", id: url, url } });
  uploaded.set(url, doc._id);
  console.log("uploaded", filename);
  return doc._id;
}
const image = async (url: string, extra: Record<string, unknown> = {}) => ({ _type: "image", asset: { _type: "reference", _ref: await asset(url) }, ...extra });
const items = (arr: { name: string; description?: string; price: string; note?: string }[] = []) =>
  arr.map((i) => ({ _type: "menuItem", _key: key(), ...i }));

async function main() {
  const tx = client.transaction();
  const s = FALLBACK.settings;

  const settings: Record<string, unknown> = {
    _id: "siteSettings",
    _type: "siteSettings",
    contactEmail: s.contactEmail,
    facebookUrl: s.facebookUrl,
    instagramUrl: s.instagramUrl,
    testimonials: s.testimonials.map((t) => ({ _type: "testimonial", _key: key(), ...t })),
  };
  for (const slot of editorConfig.imageSlots) {
    if (slot.max) settings[slot.name] = await Promise.all((s.imageLists[slot.name] ?? []).map(async (im) => ({ ...(await image(im.src, { alt: im.alt })), _key: key() })));
    else if (s.images[slot.name]) settings[slot.name] = await image(s.images[slot.name]);
  }
  tx.createOrReplace(settings as never);

  for (const [venue, h] of Object.entries(FALLBACK.hours)) {
    tx.createOrReplace({ _id: `hours-${venue}`, _type: "venueHours", venue, summary: h.summary, lines: h.lines });
  }

  FALLBACK.menu.forEach((m, i) => {
    tx.createOrReplace({
      _id: `menu-${m.id}`,
      _type: "menuSection",
      title: m.label,
      key: { _type: "slug", current: m.id },
      order: i + 1,
      isHappyHour: Boolean(m.isHappyHour),
      items: items(m.items),
      footerNote: m.footer,
      extrasTitle: m.extrasTitle,
      extras: items(m.extras),
      hhHeadline: m.hhHeadline,
      hhTimes: m.hhTimes,
      hhWhere: m.hhWhere,
      hhFinePrint: m.hhFinePrint,
      columns: (m.columns ?? []).map((c) => ({ _type: "menuColumn", _key: key(), title: c.title, items: items(c.items) })),
    });
  });

  // The launch events are all in the past. They're kept as examples to copy; the site hides them.
  for (const e of FALLBACK.events) {
    const venueKey = editorConfig.venues.find((v) => v.name === e.venue)?.key ?? editorConfig.venues[0].key;
    tx.createOrReplace({
      _id: `event-${e.startsAt.slice(0, 10)}-${slug(e.title)}`,
      _type: "event",
      title: e.title,
      startsAt: new Date(e.startsAt).toISOString(),
      endsAt: e.endsAt ? new Date(e.endsAt).toISOString() : undefined,
      timeDetails: e.timeDetails,
      venue: venueKey,
      description: e.description,
      price: e.price,
      ticketUrl: e.ticketUrl,
      saveTheDateOnly: false,
    });
  }

  for (const [i, p] of FALLBACK.photos.entries()) {
    const file = p.src.split("/").pop()!.replace(/\.\w+$/, "");
    tx.createOrReplace({ _id: `photo-${file}`, _type: "galleryPhoto", image: await image(p.src), alt: p.alt, category: p.category, order: (i + 1) * 10 });
  }

  const res = await tx.commit();
  console.log("seeded", res.results.length, "documents,", uploaded.size, "photos");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
