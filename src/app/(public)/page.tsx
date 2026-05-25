import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/marketing/section-header";
import { BRAND } from "@/lib/content/brand";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { CURRICULUM_PILLARS } from "@/lib/content/programs-detail";
import { SITE } from "@/lib/constants";

const values = [
  { name: "Integrity", color: "text-[var(--voci-blue)]" },
  { name: "Excellence", color: "text-[var(--voci-red)]" },
  { name: "Empowerment", color: "text-[var(--voci-gold)]" },
  { name: "Impact", color: "text-[var(--voci-dark-blue)]" },
  { name: "Collaboration", color: "text-[var(--voci-blue)]" },
  { name: "Creativity", color: "text-[var(--voci-red)]" },
];

const pillarColors: Record<string, string> = {
  blue: "bg-[var(--voci-blue)]",
  red: "bg-[var(--voci-red)]",
  gold: "bg-[var(--voci-gold)]",
};

export default function HomePage() {
  return (
    <>
      <section
        className="relative flex min-h-[90vh] items-center justify-center bg-cover bg-center pt-20"
        style={{ backgroundImage: `url(${BRAND.heroImage})` }}
      >
        <div className="hero-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
          <h1 className="font-display text-4xl font-bold leading-tight text-[var(--voci-blue)] md:text-5xl lg:text-6xl">
            Your voice is your power. Use it to inspire, lead, and change the world.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/95 md:text-xl">
            {SITE.fullName} empowers transformative leaders through exceptional communication,
            authentic personal branding, and principled leadership.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/programs">
              <Button size="lg" className="btn-pill px-8">Explore Programs</Button>
            </Link>
            <Link href="/apply">
              <Button variant="outline" size="lg" className="btn-pill border-white text-white hover:bg-white hover:text-[var(--voci-dark-blue)] px-8">
                Join Our Movement
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[var(--voci-light-blue)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeader
                subtitle="WHO WE ARE"
                subtitleClass="text-[var(--voci-red)]"
                title="A Movement for Transformative Communication and Leadership"
                className="text-left mb-6"
              />
              <p className="text-lg text-[var(--voci-dark-blue)]">
                VOCI is dedicated to developing a wide network of individuals who champion excellence,
                integrity, and empowerment — equipping emerging leaders unsure of their value to transform
                their voices into forces for solutions and quality decision-making.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {values.map((v) => (
                  <div key={v.name} className="rounded-xl bg-white p-4 text-center shadow-sm">
                    <span className={`font-display font-bold ${v.color}`}>{v.name}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-pill mt-6 inline-block bg-[var(--voci-gold)] px-6 py-3 text-sm font-bold text-[var(--voci-dark-blue)]">
                Read Our Story →
              </Link>
            </div>
            <div className="relative">
              <Image
                src={BRAND.aboutImage}
                alt="VOCI leadership workshop"
                width={600}
                height={450}
                className="rounded-2xl shadow-xl"
                unoptimized
              />
              <div className="absolute -bottom-4 -left-4 grid grid-cols-3 gap-2 rounded-xl border-2 border-[var(--voci-gold)] bg-[var(--voci-dark-blue)] p-4 text-white shadow-lg">
                {COHORT_REPORT.stats.slice(0, 3).map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="font-display text-2xl font-bold text-[var(--voci-gold)]">{s.value}</p>
                    <p className="text-xs">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="WHAT WE OFFER"
            subtitleClass="text-[var(--voci-blue)]"
            title="Transformative Programs for Global Leaders"
            description="Three core pillars culminating in VOCI Leadership Certification."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {CURRICULUM_PILLARS.map((p) => (
              <div key={p.id} className="rounded-2xl border border-[var(--voci-light-blue)] bg-white p-6 shadow-lg">
                <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-white ${pillarColors[p.color]}`}>
                  <span className="font-display text-2xl">◆</span>
                </div>
                <h3 className="font-display text-center text-lg font-bold">{p.title}</h3>
                <p className="mt-3 text-center text-sm text-[var(--voci-gray-text)]">{p.summary}</p>
                <ul className="mt-4 space-y-1 text-sm">
                  {p.features.slice(0, 3).map((f) => (
                    <li key={f} className="text-[var(--voci-dark-blue)]">✓ {f}</li>
                  ))}
                </ul>
                <Link href={`/programs#${p.id}`} className="mt-4 block text-center text-sm font-bold text-[var(--voci-blue)] hover:underline">
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--voci-light-blue)] py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="COHORT 1 IMPACT"
            subtitleClass="text-[var(--voci-red)]"
            title="MUT Foundation Phase — Jan–April 2026"
            description="Our first cohort proved the model. Explore the full progress report."
          />
          <div className="grid gap-4 sm:grid-cols-4">
            {COHORT_REPORT.stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-white p-6 text-center shadow-sm">
                <p className="font-display text-3xl font-bold text-[var(--voci-gold)]">{s.value}</p>
                <p className="mt-1 text-sm text-[var(--voci-gray-text)]">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/cohort-report">
              <Button className="btn-pill bg-[var(--voci-dark-blue)]">Read Cohort 1 Report</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 text-center">
        <h2 className="font-display text-2xl font-bold">Ready for Cohort 2?</h2>
        <p className="mt-4 text-[var(--voci-gray-text)]">Apply, partner, or sign in to the member portal.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/apply"><Button className="btn-pill bg-[var(--voci-red)]">Apply Now</Button></Link>
          <Link href="/partner"><Button variant="outline">Partner with VOCI</Button></Link>
          <Link href="/login"><Button variant="ghost">Member Portal</Button></Link>
        </div>
      </section>
    </>
  );
}
