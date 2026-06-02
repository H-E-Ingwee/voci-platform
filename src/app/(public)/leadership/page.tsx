import { PageHero } from "@/components/marketing/page-hero";
import { LeadershipGovernance } from "@/components/marketing/leadership-governance";
import { getMarketingHeroImage } from "@/lib/content/hero-media";
import { getGalleryPortraitUrls } from "@/lib/content/marketing-portraits";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Leadership & Governance",
  "VOCI's four-tier global governance — servant leadership, values alignment, and phased growth from MUT to worldwide impact."
);

export default async function LeadershipPage() {
  const [heroImage, heroPortraits] = await Promise.all([
    getMarketingHeroImage(),
    getGalleryPortraitUrls(6),
  ]);

  return (
    <>
      <PageHero
        title="Leadership & Governance"
        subtitle="Four-tier global structure — servant leadership, values alignment, phased growth toward 2035."
        image={heroImage}
      />
      <LeadershipGovernance heroPortraits={heroPortraits} />
    </>
  );
}
