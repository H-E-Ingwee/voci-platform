import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { ContactFormSection } from "@/components/marketing/contact-form-section";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Contact",
  "Get in touch with VOCI — applications, partnerships, events, and general enquiries at Murang'a University."
);

export default async function ContactPage() {
  return (
    <>
      <GalleryPageHero
        title="Get in Touch with VOCI"
        subtitle="We're here to help you unlock your potential."
        slot={10}
      />
      <ContactFormSection />
    </>
  );
}
