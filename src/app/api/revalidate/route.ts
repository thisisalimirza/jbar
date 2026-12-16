import { revalidateTag } from "next/cache";
import { WP_TAG } from "@/lib/wp/client";

// Optional on-demand refresh of WordPress content.
// Inactive (404) until WP_REVALIDATE_SECRET is set in the Vercel project.
// Call: POST /api/revalidate with header "x-revalidate-secret: <secret>".
// Without it, edits in WordPress show up within 10 minutes through ISR.
async function handle(req: Request) {
  const secret = process.env.WP_REVALIDATE_SECRET;
  if (!secret) return new Response("Not found", { status: 404 });
  const given = req.headers.get("x-revalidate-secret") ?? new URL(req.url).searchParams.get("secret");
  if (given !== secret) return new Response("Unauthorized", { status: 401 });
  revalidateTag(WP_TAG, { expire: 0 });
  revalidateTag("jbar-wp", { expire: 0 });
  return Response.json({ revalidated: true, at: new Date().toISOString() });
}

export const POST = handle;
export const GET = handle;
