import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SITE } from "@/lib/constants";

const pillars = [
  { title: "Effective Communication", desc: "Public speaking, storytelling, and precision in every word." },
  { title: "Authentic Personal Branding", desc: "Value-driven identity in a competitive world." },
  { title: "Principled Leadership", desc: "Ethics, resilience, and societal transformation." },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--voci-navy)] px-4 py-24 text-[var(--voci-cream)]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--voci-gold)]">
            Voice of Change Initiative
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Your voice is your power.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90">
            Use it to inspire, lead, and change the world. {SITE.tagline}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/apply">
              <Button size="lg">Join Cohort</Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="border-[var(--voci-gold)] text-[var(--voci-gold)] hover:bg-[var(--voci-gold)] hover:text-[var(--voci-navy)]">
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-center text-3xl font-bold text-[var(--voci-navy)]">Three pillars</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <Card key={p.title} className="border-t-4 border-t-[var(--voci-gold)]">
              <h3 className="font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-[var(--voci-navy)]/80">{p.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold">MUT Cohort 1 — in motion</h2>
              <p className="mt-4 text-[var(--voci-navy)]/80">
                Murang&apos;a University of Technology hosts our Foundation Phase: 11 weeks, 22 sessions,
                four VOCI Hubs, and peer mentorship groups building the next generation of change-makers.
              </p>
              <Link href="/impact" className="mt-6 inline-block text-sm font-semibold text-[var(--voci-gold)] hover:underline">
                View impact →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "5+", l: "Sessions delivered" },
                { n: "4", l: "VOCI Hubs" },
                { n: "3", l: "Curriculum pillars" },
                { n: "8", l: "Spheres of influence" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-[var(--voci-cream)] p-6 text-center">
                  <p className="text-3xl font-bold text-[var(--voci-navy)]">{s.n}</p>
                  <p className="text-sm text-[var(--voci-navy)]/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-bold">Ready to find your voice?</h2>
        <p className="mt-4 text-[var(--voci-navy)]/80">
          Apply for membership, partner with VOCI, or sign in to the member portal.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/partner"><Button variant="secondary">Partner with VOCI</Button></Link>
          <Link href="/login"><Button variant="ghost">Member sign in</Button></Link>
        </div>
      </section>
    </>
  );
}
