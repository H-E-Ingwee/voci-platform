import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import { PartnerForm } from "@/components/marketing/partner-form";

export default async function PartnerPage() {
  return (
    <>
      <GalleryPageHero
        title="Partner with VOCI"
        subtitle="Institutions, CBOs, corporates, and young professional networks — build transformative impact together."
        slot={9}
      />
      <PartnersMarquee title="TRUSTED BY" />
      <PartnerForm />
    </>
  );
}
