import { getGalleryItems } from "@/lib/gallery";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";

export type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
export { GALLERY_FILTERS } from "@/lib/content/gallery-data";

export function getPublishedGallery(filter?: GalleryPillar | "All"): GalleryItem[] {
  const items = getGalleryItems();
  return items.filter(
    (i) => i.published && (!filter || filter === "All" || i.pillar === filter)
  );
}

export function getFeaturedGallery(limit = 4): GalleryItem[] {
  return getGalleryItems().filter((i) => i.published && i.featured).slice(0, limit);
}
