import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { TeamMemberCard } from "@/components/marketing/team-member-card";
import { EXECUTIVE_TEAM, CHAPTER_LEADERS } from "@/lib/content/governance";
import { withGalleryPortraits } from "@/lib/content/marketing-portraits";
import { getMarketingHeroImage } from "@/lib/content/hero-media";
import { Button } from "@/components/ui/button";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Our Team",
  "Meet VOCI's founder, chapter coordinators, and hub leads driving Cohort 1 at Murang'a University."
);

export default async function TeamPage() {
  const [heroImage, executives, chapterLeaders] = await Promise.all([
    getMarketingHeroImage(),
    withGalleryPortraits([...EXECUTIVE_TEAM]),
    withGalleryPortraits([...CHAPTER_LEADERS]),
  ]);

  return (
    <>
      <PageHero
        title="Our Transformative Leadership"
        subtitle="The people guiding VOCI at MUT — from global vision to campus delivery."
        image={heroImage}
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <SectionHeader
          subtitle="EXECUTIVE LEADERSHIP"
          subtitleClass="text-[var(--voci-red)]"
          title="Founding leadership"
          description="Strategic direction, partnerships, and curriculum for Cohort 1."
          className="mb-10"
        />
        <div className="grid gap-6 md:grid-cols-2">
          {executives.map((m) => (
            <TeamMemberCard key={m.name} {...m} featured />
          ))}
        </div>

        <SectionHeader
          subtitle="COHORT 1"
          subtitleClass="text-[var(--voci-blue)]"
          title="Chapter & hub coordinators"
          description="Session photos represent our active leaders until dedicated portraits are published."
          className="mb-10 mt-20"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {chapterLeaders.map((m) => (
            <TeamMemberCard key={m.title} {...m} />
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[var(--voci-dark-blue)] p-10 text-center text-white">
          <h3 className="font-display text-2xl font-bold">Join the movement</h3>
          <p className="mx-auto mt-3 max-w-lg text-sm text-white/85">
            Cohort 2 recruitment and expanded leadership roles — apply or partner with VOCI.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/apply">
              <Button className="btn-pill bg-[var(--voci-red)]">Apply</Button>
            </Link>
            <Link href="/leadership">
              <Button variant="outline" className="btn-pill border-white text-white hover:bg-white/10">
                Governance model
              </Button>
            </Link>
            <Link href="/gallery">
              <Button variant="outline" className="btn-pill border-white/40 text-white hover:bg-white/10">
                Session gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
