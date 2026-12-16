import { createRevalidateHandler } from "@brask/site-editor/revalidate";

// Inactive until SANITY_REVALIDATE_SECRET is set on Vercel and a Sanity webhook points here.
// Until then, edits show within 60 seconds through ISR.
export const POST = createRevalidateHandler();
