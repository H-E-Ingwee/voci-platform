import { getGalleryHeroImages, getHeroImageForSlot } from "@/lib/content/hero-media";
import { BRAND } from "@/lib/content/brand";
import { DynamicHero } from "@/components/marketing/dynamic-hero";

export async function HomeHero() {
  const [backgroundImages, featuredImage] = await Promise.all([
    getGalleryHeroImages(6),
    getHeroImageForSlot(0),
  ]);

  return (
    <DynamicHero
      backgroundImage={featuredImage}
      backgroundImages={backgroundImages.length ? backgroundImages : [featuredImage]}
      videoUrl={BRAND.heroVideoUrl || undefined}
    />
  );
}
