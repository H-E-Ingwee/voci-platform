import { PageHero } from "@/components/marketing/page-hero";
import { getHeroImageForSlot } from "@/lib/content/hero-media";

/**
 * Server component wrapper around PageHero.
 * Fetches a gallery image at the given slot so every page gets a real photo.
 * Each page should use a unique slot (0–11) so they show different images.
 */
export async function GalleryPageHero({
  title,
  subtitle,
  slot = 0,
  children,
}: {
  title: string;
  subtitle?: string;
  /** Index into the gallery pool — use a different number on each page */
  slot?: number;
  children?: React.ReactNode;
}) {
  const image = await getHeroImageForSlot(slot);
  return (
    <PageHero title={title} subtitle={subtitle} image={image}>
      {children}
    </PageHero>
  );
}
