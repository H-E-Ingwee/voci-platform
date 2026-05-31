import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SessionGallery } from "@/components/marketing/session-gallery";
import { getPublishedGallery } from "@/lib/content/gallery";
import { Button } from "@/components/ui/button";

export default function GalleryPage() {
  const items = getPublishedGallery();

  return (
    <>
      <PageHero
        title="Session Gallery"
        subtitle="Moments from Cohort 1 — communication, branding, leadership, and hub formation."
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <p className="mb-8 text-center text-sm text-[var(--voci-muted)]">
          Placeholder photos represent session themes until official Cohort 1 media is uploaded.
        </p>
        <SessionGallery items={items} />
        <div className="mt-16 rounded-3xl bg-gradient-to-br from-[var(--voci-dark-blue)] to-[var(--voci-blue)] p-10 text-center text-white">
          <h2 className="font-display text-2xl font-bold">Want to be in the next cohort?</h2>
          <p className="mt-3 text-white/85">Apply now and join a community of emerging leaders.</p>
          <Link href="/apply" className="mt-6 inline-block">
            <Button className="btn-pill bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
              Apply to VOCI
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
