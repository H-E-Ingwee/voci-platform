import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { BRAND } from "@/lib/content/brand";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Impact" };

export default function ImpactPage() {
  return (
    <>
      <PageHero
        title="Impact & Outcomes"
        subtitle={`${COHORT_REPORT.cohort} · ${COHORT_REPORT.campus}`}
        image={BRAND.aboutImage}
      />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COHORT_REPORT.stats.map((m) => (
            <div key={m.label} className="rounded-xl bg-[var(--voci-light-blue)] p-6 text-center">
              <p className="font-display text-3xl font-bold text-[var(--voci-gold)]">{m.value}</p>
              <p className="text-sm text-[var(--voci-gray-text)]">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm border">
            <p className="text-sm italic text-[var(--voci-gray-text)]">
              &ldquo;Session 1 helped me articulate three unique abilities I had never named before. My personal vision started that day.&rdquo;
            </p>
            <p className="mt-3 text-sm font-bold">— Cohort 1 Member, MUT</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm border">
            <p className="text-sm italic text-[var(--voci-gray-text)]">
              &ldquo;The Power of Words changed how I frame every presentation. Precision is now non-negotiable.&rdquo;
            </p>
            <p className="mt-3 text-sm font-bold">— Cohort 1 Member, MUT</p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-[var(--voci-dark-blue)] p-8 text-white text-center">
          <h2 className="font-display text-xl font-bold">Official Progress Report v2.0</h2>
          <p className="mt-2 text-sm text-white/80">
            Full chronological journey Jan–April 2026 — curriculum, hubs, challenges, and way forward for Cohort 2.
          </p>
          <Link href="/cohort-report" className="mt-6 inline-block">
            <Button className="btn-pill bg-[var(--voci-gold)] text-[var(--voci-dark-blue)]">Read Full Report</Button>
          </Link>
        </div>

        <p className="mt-8 text-center text-sm text-[var(--voci-gray-text)]">
          Staff: export live metrics from the{" "}
          <Link href="/admin/impact" className="font-semibold text-[var(--voci-blue)]">admin impact dashboard</Link>.
        </p>
      </section>
    </>
  );
}
