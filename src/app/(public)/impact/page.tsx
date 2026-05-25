import { Card } from "@/components/ui/card";

export default function ImpactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Impact</h1>
      <p className="mt-4 max-w-2xl text-[var(--voci-navy)]/80">
        Cohort 1 at Murang&apos;a University of Technology — Foundation Phase outcomes and stories.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Cohort members", value: "Growing" },
          { label: "Sessions delivered", value: "5+" },
          { label: "VOCI Hubs active", value: "4" },
          { label: "Programme weeks", value: "11" },
        ].map((m) => (
          <Card key={m.label} className="text-center">
            <p className="text-3xl font-bold text-[var(--voci-gold)]">{m.value}</p>
            <p className="mt-1 text-sm text-[var(--voci-navy)]/70">{m.label}</p>
          </Card>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Stories of transformation</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <p className="text-sm italic text-[var(--voci-navy)]/80">
              &ldquo;Session 1 helped me articulate three unique abilities I had never named before. My personal vision
              started that day.&rdquo;
            </p>
            <p className="mt-4 text-sm font-semibold">— Cohort 1 Member, MUT</p>
          </Card>
          <Card>
            <p className="text-sm italic text-[var(--voci-navy)]/80">
              &ldquo;The Power of Words session changed how I frame every presentation. Precision is now non-negotiable
              for me.&rdquo;
            </p>
            <p className="mt-4 text-sm font-semibold">— Cohort 1 Member, MUT</p>
          </Card>
        </div>
      </section>

      <section className="mt-12 rounded-xl bg-[var(--voci-navy)] p-8 text-[var(--voci-cream)]">
        <h2 className="font-display text-xl font-bold">Reports</h2>
        <p className="mt-2 text-sm opacity-90">
          Official Progress and Impact reports are available to partners and leadership. Sign in as staff to export
          metrics from the admin dashboard.
        </p>
      </section>
    </div>
  );
}
