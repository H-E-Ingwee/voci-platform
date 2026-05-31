import { getPublishedGallery } from "@/lib/content/gallery";
import { BRAND } from "@/lib/content/brand";

/** Prefer first published gallery image for marketing heroes */
export async function getMarketingHeroImage(): Promise<string> {
  try {
    const items = await getPublishedGallery();
    const featured = items.find((i) => i.featured) ?? items[0];
    if (featured?.imageUrl) return featured.imageUrl;
  } catch {
    /* fallback */
  }
  return BRAND.heroImageFallback;
}
