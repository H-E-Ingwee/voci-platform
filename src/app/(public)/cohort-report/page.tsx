import Link from "next/link";
import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { Button } from "@/components/ui/button";

import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Cohort 1 Progress Report",
  "VOCI Cohort 1 outcomes at MUT — sessions, hubs, curriculum pillars, and the path to Cohort 2."
);

export default async function CohortReportPage() {
  return (
    <>
      <GalleryPageHero
        title="Cohort 1 Progress Report"
        subtitle={`${COHORT_REPORT.period} · ${COHORT_REPORT.campus} · Ref ${COHORT_REPORT.ref} v${COHORT_REPORT.version}`}
        slot={4}
      />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-4">
          {COHORT_REPORT.stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-[var(--voci-light-blue)] p-6 text-center">
              <p className="font-display text-3xl font-bold text-[var(--voci-gold)]">{s.value}</p>
              <p className="text-sm text-[var(--voci-gray-text)]">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <SectionHeader subtitle="01" title="Executive Summary" className="text-left" />
          <p className="text-[var(--voci-gray-text)]">{COHORT_REPORT.executiveSummary}</p>
        </div>

        <div className="mt-12">
          <SectionHeader subtitle="03" title="Objectives of Cohort 1" className="text-left" />
          <ul className="space-y-2">
            {COHORT_REPORT.objectives.map((o) => (
              <li key={o} className="flex gap-2 text-[var(--voci-dark-blue)]">
                <span className="text-[var(--voci-red)]">◆</span> {o}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <SectionHeader subtitle="04" title="Curriculum Journey" className="text-left" />
          {COHORT_REPORT.pillars.map((p) => (
            <div key={p.name} className="mb-8 rounded-xl border border-[var(--voci-light-blue)] p-6">
              <h3 className="font-display text-xl font-bold text-[var(--voci-blue)]">{p.name}</h3>
              <p className="text-sm text-[var(--voci-gray-text)]">{p.period}</p>
              {"sessions" in p && p.sessions && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b text-[var(--voci-red)]">
                        <th className="py-2 pr-4">Date</th>
                        <th className="py-2 pr-4">Session</th>
                        <th className="py-2">Outcomes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.sessions.map((s) => (
                        <tr key={s.date} className="border-b border-[var(--voci-light-blue)]">
                          <td className="py-3 pr-4 font-medium">{s.date}</td>
                          <td className="py-3 pr-4">{s.title}</td>
                          <td className="py-3 text-[var(--voci-gray-text)]">{s.outcomes.join(" · ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {"highlights" in p && p.highlights && (
                <ul className="mt-3 list-disc pl-5 text-sm">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12">
          <SectionHeader subtitle="Hubs" title="Four VOCI Hubs" className="text-left" />
          <div className="grid gap-4 sm:grid-cols-2">
            {COHORT_REPORT.hubs.map((h) => (
              <div key={h.name} className="rounded-xl bg-white p-5 shadow-sm border">
                <span className="text-2xl">{h.icon}</span>
                <h4 className="mt-2 font-display font-bold">{h.name}</h4>
                <p className="text-sm text-[var(--voci-gray-text)]">{h.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--voci-success)]">Way forward</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {COHORT_REPORT.wayForward.map((w) => (
                <li key={w}>→ {w}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--voci-red)]">Challenges addressed</h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--voci-gray-text)]">
              {COHORT_REPORT.challenges.map((c) => (
                <li key={c}>• {c}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center text-sm italic">
          Prepared by {COHORT_REPORT.founder} · {COHORT_REPORT.ref}
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link href="/apply"><Button className="btn-pill bg-[var(--voci-red)]">Apply for Cohort 2</Button></Link>
          <Link href="/login"><Button variant="outline">Member Portal</Button></Link>
        </div>
      </section>
    </>
  );
}
