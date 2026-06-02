import Link from "next/link";
import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { getPublicResources, getMemberResourcesPreview } from "@/lib/data/public-resources";

import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Resources",
  "Public worksheets, policy excerpts, and member-preview materials from the VOCI programme library."
);

export default async function ResourcesPage() {
  const [publicResources, memberPreview] = await Promise.all([
    getPublicResources(),
    getMemberResourcesPreview(),
  ]);

  return (
    <>
      <GalleryPageHero
        title="Resources"
        subtitle="Curated curriculum materials, tools, and references for your growth journey."
        slot={5}
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="LIBRARY"
            subtitleClass="text-[var(--voci-blue)]"
            title="Public library"
            description="Free to access — download or open below."
            className="text-left"
          />
          {publicResources.length === 0 ? (
            <EmptyState
              title="Public resources coming soon"
              description="We're publishing worksheets and policy excerpts for the community."
              actionLabel="Contact us"
              actionHref="/contact"
            />
          ) : (
            <div className="mt-8 space-y-3">
              {publicResources.map((r) => {
                const href = r.url ?? r.file_path;
                return (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--voci-border)] bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex flex-wrap gap-2">
                        {r.pillar && <Badge variant="blue">{r.pillar}</Badge>}
                        <Badge variant="outline">{r.resource_type}</Badge>
                      </div>
                      <p className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{r.title}</p>
                      {r.description && (
                        <p className="mt-1 text-sm text-[var(--voci-muted)]">{r.description}</p>
                      )}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--voci-blue)]"
                      >
                        Open <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="text-sm text-[var(--voci-muted)]">Available in portal</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[var(--voci-light-blue)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="MEMBERS"
            subtitleClass="text-[var(--voci-gold)]"
            title="Member-only materials"
            description="Sign in to the portal for session recaps, worksheets, and cohort resources."
            className="text-left"
          />
          {memberPreview.length > 0 && (
            <ul className="mt-6 space-y-2 text-sm text-[var(--voci-muted)]">
              {memberPreview.map((r) => (
                <li key={r.id} className="rounded-lg bg-white px-4 py-3">
                  {r.title} · <span className="text-[var(--voci-gold)]">{r.resource_type}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8">
            <Link href="/login" className="font-semibold text-[var(--voci-blue)] hover:underline">
              Sign in to the member portal →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
