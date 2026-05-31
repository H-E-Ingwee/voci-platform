import { PageHero } from "@/components/marketing/page-hero";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import { PartnerForm } from "@/components/marketing/partner-form";

export default function PartnerPage() {
  return (
    <>
      <PageHero
        title="Partner with VOCI"
        subtitle="Institutions, CBOs, corporates, and young professional networks — build transformative impact together."
      />
      <PartnersMarquee title="TRUSTED BY" />
      <PartnerForm />
    </>
  );
}
