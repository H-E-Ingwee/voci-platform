import { getPublishedGallery } from "@/lib/content/gallery";
import { BRAND } from "@/lib/content/brand";

/**
 * Returns a list of gallery image URLs for use in heroes.
 * The first item is always the featured (or first) image.
 * Subsequent items rotate through the remaining gallery for per-page variety.
 */
export async function getGalleryHeroImages(count = 12): Promise<string[]> {
  try {
    const items = await getPublishedGallery();
    if (!items.length) return [];
    // Put featured images first, then the rest
    const featured = items.filter((i) => i.featured);
    const rest = items.filter((i) => !i.featured);
    const ordered = [...featured, ...rest];
    return ordered.slice(0, count).map((i) => i.imageUrl);
  } catch {
    return [];
  }
}

/** Primary hero image — featured gallery photo or Pexels fallback */
export async function getMarketingHeroImage(): Promise<string> {
  const images = await getGalleryHeroImages(1);
  return images[0] ?? BRAND.heroImageFallback;
}

/**
 * Pick a gallery image by page "slot" index.
 * Each page gets a different photo from the gallery pool.
 * Falls back to the Pexels URL if gallery is empty.
 */
export async function getHeroImageForSlot(slot: number): Promise<string> {
  const images = await getGalleryHeroImages(20);
  if (!images.length) return BRAND.heroImageFallback;
  return images[slot % images.length] ?? BRAND.heroImageFallback;
}
