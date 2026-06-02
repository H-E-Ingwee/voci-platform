import Link from "next/link";
import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { SessionGallery } from "@/components/marketing/session-gallery";
import { getPublishedGallery } from "@/lib/content/gallery";
import { Button } from "@/components/ui/button";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Session Gallery",
  "Photos from VOCI Cohort 1 — sessions, hubs, and community moments at Murang'a University."
);

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const items = await getPublishedGallery();

  return (
    <>
      <GalleryPageHero
        title="Session Gallery"
        subtitle={`${items.length} moments from Cohort 1 — communication, branding, leadership, and hub life.`}
        slot={8}
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        {items.length === 0 ? (
          <p className="text-center text-[var(--voci-muted)]">
            Gallery photos will appear here as they are uploaded. Check back soon.
          </p>
        ) : (
          <SessionGallery items={items} />
        )}
        <div className="mt-16 rounded-3xl bg-gradient-to-br from-[var(--voci-dark-blue)] to-[var(--voci-blue)] p-10 text-center text-white">
          <h2 className="font-display text-2xl font-bold">Want to be in the next cohort?</h2>
          <Link href="/apply" className="mt-6 inline-block">
            <Button className="btn-pill bg-[var(--voci-gold)] text-[var(--voci-dark-blue)]">Apply to VOCI</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
