import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { GOVERNANCE_TIERS, GOVERNANCE_PRINCIPLES } from "@/lib/content/governance";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Leadership & Governance" };

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        title="Leadership & Governance"
        subtitle="Four-tier global structure — servant leadership, values alignment, phased growth toward 2035."
      />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeader
          subtitle="Philosophy"
          title="How VOCI Leads"
          description="From Murang'a to a global movement — decentralized, principled, and accountable."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {GOVERNANCE_PRINCIPLES.map((p) => (
            <div key={p.title} className="rounded-xl bg-[var(--voci-light-blue)] p-5">
              <h3 className="font-display font-bold text-[var(--voci-red)]">{p.title}</h3>
              <p className="mt-2 text-sm text-[var(--voci-gray-text)]">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 space-y-8">
          {GOVERNANCE_TIERS.map((t) => (
            <div key={t.tier} className="rounded-2xl border-2 border-[var(--voci-blue)]/20 p-6">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="rounded-full bg-[var(--voci-dark-blue)] px-3 py-1 text-sm font-bold text-white">
                  Tier {t.tier}
                </span>
                <h3 className="font-display text-xl font-bold">{t.body}</h3>
                <span className="text-sm text-[var(--voci-gray-text)]">({t.scope})</span>
              </div>
              <p className="mt-2 text-sm">{t.function}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.roles.map((r) => (
                  <span key={r} className="rounded-full bg-white px-3 py-1 text-xs border shadow-sm">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-[var(--voci-gray-text)]">
            MUT Cohort 1 operates at Tier 4 (Local Chapter). National and global tiers activate as VOCI scales per Public Profile 2025.
          </p>
          <Link href="/team" className="mt-4 inline-block">
            <Button>Meet Our Team</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
