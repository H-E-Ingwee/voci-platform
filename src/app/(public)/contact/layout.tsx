import { publicPageMetadata } from "@/lib/seo/metadata";
import { SITE } from "@/lib/constants";

export const metadata = publicPageMetadata(
  "Contact",
  `Get in touch with ${SITE.fullName} — questions about programmes, partnerships, or membership at MUT.`
);

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
