import GalleryView from "@/components/GalleryView";
import { getGallery } from "@/content/jbar";

export const revalidate = 600;

export default async function GalleryPage() {
  const photos = await getGallery();
  return <GalleryView photos={photos} />;
}
