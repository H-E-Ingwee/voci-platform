import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SessionGallery } from "@/components/marketing/session-gallery";
import { getPublishedGallery } from "@/lib/content/gallery";
import { Button } from "@/components/ui/button";

export default async function GalleryPage() {
  const items = await getPublishedGallery();

  return (
    <>
      <PageHero title="Session Gallery" subtitle="Moments from Cohort 1 — communication, branding, leadership, and hub formation." />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <SessionGallery items={items} />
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
