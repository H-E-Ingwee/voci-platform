import { getPublishedPartners } from "@/lib/data/partners";
import { PartnersMarqueeClient } from "./partners-marquee-client";

export async function PartnersMarquee({ title }: { title?: string }) {
  const partners = await getPublishedPartners();
  return <PartnersMarqueeClient partners={partners} title={title} />;
}
