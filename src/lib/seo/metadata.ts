import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { BRAND } from "@/lib/content/brand";

export function publicPageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      images: [{ url: BRAND.ogImage, width: 1200, height: 630, alt: SITE.fullName }],
    },
  };
}
