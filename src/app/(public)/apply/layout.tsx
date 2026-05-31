import { publicPageMetadata } from "@/lib/seo/metadata";
import { COHORT_COPY } from "@/lib/content/brand";

export const metadata = publicPageMetadata(
  "Apply",
  `Apply for ${COHORT_COPY.activeRecruitment} at Murang'a University — join VOCI's communication and leadership programme.`
);

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
