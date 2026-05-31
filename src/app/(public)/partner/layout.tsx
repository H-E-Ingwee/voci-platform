import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Partner with VOCI",
  "Partner with VOCI — institutions, CBOs, corporates, and young professional networks building transformative impact together."
);

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
