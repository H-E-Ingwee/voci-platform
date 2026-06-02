import { ApplyForm } from "@/components/marketing/apply-form";
import { getHeroImageForSlot } from "@/lib/content/hero-media";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { COHORT_COPY } from "@/lib/content/brand";

export const metadata = publicPageMetadata(
  "Apply",
  `Apply for VOCI ${COHORT_COPY.activeRecruitment} at Murang'a University — communication, branding, and principled leadership.`
);

export default async function ApplyPage() {
  const heroImage = await getHeroImageForSlot(11);
  return <ApplyForm heroImage={heroImage} />;
}
