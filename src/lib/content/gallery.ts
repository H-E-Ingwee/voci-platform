import { getGalleryItems, getAdminGalleryItems } from "@/lib/data/gallery";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";

export type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
export { GALLERY_FILTERS } from "@/lib/content/gallery-data";

export async function getPublishedGallery(filter?: GalleryPillar | "All"): Promise<GalleryItem[]> {
  const items = await getGalleryItems();
  if (!filter || filter === "All") return items;
  return items.filter((i) => i.pillar === filter);
}

export async function getFeaturedGallery(limit = 4): Promise<GalleryItem[]> {
  const items = await getGalleryItems();
  const featured = items.filter((i) => i.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  return items.slice(0, limit);
}

export { getAdminGalleryItems };
