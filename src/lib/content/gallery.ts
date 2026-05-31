import { getGalleryItems, getAdminGalleryItems } from "@/lib/data/gallery";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";

export type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
export { GALLERY_FILTERS } from "@/lib/content/gallery-data";

export async function getPublishedGallery(filter?: GalleryPillar | "All"): Promise<GalleryItem[]> {
  const items = await getGalleryItems();
  return items.filter(
    (i) => i.published && (!filter || filter === "All" || i.pillar === filter)
  );
}

export async function getFeaturedGallery(limit = 4): Promise<GalleryItem[]> {
  const items = await getGalleryItems();
  return items.filter((i) => i.published && i.featured).slice(0, limit);
}

export { getAdminGalleryItems };
