import { defineEditorConfig } from "@brask/site-editor";

// J Bar's settings for the Brask site editor. Project id and dataset are public identifiers, not secrets.
export const editorConfig = defineEditorConfig({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "__PROJECT_ID__",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  studioTitle: "J Bar website",
  timeZone: "America/New_York",
  features: { events: true, menu: true, hours: true, gallery: true, settings: true },
  venues: [
    { key: "jbar", name: "J Bar" },
    { key: "dome", name: "J Under the Dome" },
  ],
  imageSlots: [
    { name: "heroImage", title: "Home page top photo" },
    { name: "jbarImage", title: "J Bar card photo (home page)" },
    { name: "domeImage", title: "J Under the Dome card photo (home page)" },
    { name: "foodImages", title: "Kitchen and Bar photos (home page, 4)", max: 4 },
    { name: "cateringImage", title: "Catering banner photo (home page)" },
    { name: "privateRoomImage", title: "J Bar Private Room photo (catering page)" },
    { name: "domeEventImage", title: "J Under the Dome photo (catering page)" },
  ],
  brand: { primary: "#C8973A", background: "#111009", text: "#F5F0E8" },
  revalidateSeconds: 60,
});
