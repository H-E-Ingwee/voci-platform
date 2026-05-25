import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { CURRICULUM_PILLARS, EXPANSION_PROGRAMS, INITIATIVES } from "@/lib/content/programs-detail";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Programs" };

const pillarBorder: Record<string, string> = {
  blue: "border-t-[var(--voci-blue)]",
  red: "border-t-[var(--voci-red)]",
  gold: "border-t-[var(--voci-gold)]",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Transformative Programs"
        subtitle="Five expansion sectors united by three core pillars — campus cohort to global partnerships."
      />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeader
          subtitle="CORE CURRICULUM"
          title="Three Pillars · Combined Certification"
          description="Progressive modules designed for immediate practical application."
        />
        <div className="space-y-8">
          {CURRICULUM_PILLARS.map((p) => (
            <div
              key={p.id}
              id={p.id}
              className={`scroll-mt-24 rounded-2xl border-t-4 bg-white p-8 shadow-lg ${pillarBorder[p.color]}`}
            >
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 text-[var(--voci-gray-text)]">{p.summary}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="text-sm">✓ {f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeader subtitle="EXPANSION" subtitleClass="text-[var(--voci-red)]" title="Program Sectors" />
          <div className="grid gap-6 md:grid-cols-2">
            {EXPANSION_PROGRAMS.map((p) => (
              <div key={p.slug} className="rounded-xl border bg-[var(--voci-light-blue)] p-6">
                <h4 className="font-display font-bold">{p.title}</h4>
                <p className="mt-1 text-sm font-medium text-[var(--voci-red)]">{p.theme}</p>
                <p className="mt-2 text-xs text-[var(--voci-gray-text)]">{p.delivery}</p>
                <ul className="mt-3 space-y-1 text-sm">
                  {p.modules.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
                <Link href="/partner" className="mt-3 inline-block text-sm font-bold text-[var(--voci-blue)]">
                  Request partnership →
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <SectionHeader subtitle="INITIATIVES" title="Beyond the Classroom" />
          <div className="flex flex-wrap gap-2">
            {INITIATIVES.map((i) => (
              <span key={i} className="rounded-full border bg-white px-4 py-2 text-sm shadow-sm">
                {i}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/apply"><Button className="btn-pill bg-[var(--voci-red)]">Apply for Cohort 2</Button></Link>
        </div>
      </section>
    </>
  );
}
