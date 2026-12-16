import GalleryView from "@/components/GalleryView";
import { content } from "@/content/site";

export const revalidate = 60;

export default async function GalleryPage() {
  const photos = await content.getPhotos();
  return <GalleryView photos={photos} />;
}
