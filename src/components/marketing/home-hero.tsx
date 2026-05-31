import { getMarketingHeroImage } from "@/lib/content/hero-media";
import { BRAND } from "@/lib/content/brand";
import { DynamicHero } from "@/components/marketing/dynamic-hero";

export async function HomeHero() {
  const backgroundImage = await getMarketingHeroImage();
  return (
    <DynamicHero
      backgroundImage={backgroundImage}
      videoUrl={BRAND.heroVideoUrl || undefined}
    />
  );
}
