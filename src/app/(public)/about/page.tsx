import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { INITIATIVES } from "@/lib/content/programs-detail";
import { SITE } from "@/lib/constants";
import { SPHERES } from "@/lib/types";
import { Button } from "@/components/ui/button";

export const metadata = { title: "About Us" };

const values = [
  { name: "Integrity", desc: "Honesty and authenticity in all actions." },
  { name: "Excellence", desc: "Highest standards in communication and leadership." },
  { name: "Empowerment", desc: "Unlocking individual potential for growth." },
  { name: "Impact", desc: "Measurable positive change in society." },
  { name: "Collaboration", desc: "A supportive network of change-makers." },
  { name: "Creativity", desc: "Bold, original communication and innovation." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About The Voice of Change Initiative"
        subtitle="A global, values-driven movement for transformative communication and principled leadership."
      />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <p className="mx-auto max-w-3xl text-center text-lg text-[var(--voci-gray-text)]">
          Founded in Murang&apos;a, Kenya, {SITE.fullName} equips students, emerging leaders, and communities
          to speak with purpose, integrity, and vision — anchored in the truth that words carry transformative power.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-[var(--voci-light-blue)] p-6">
            <h3 className="font-display font-bold text-[var(--voci-blue)]">Vision</h3>
            <p className="mt-2 text-sm">
              To empower individuals to identify their full potential and sphere of influence — with exceptional
              communication, authentic personal branding, and principled leadership across all spheres of life.
            </p>
          </div>
          <div className="rounded-xl bg-[var(--voci-light-blue)] p-6">
            <h3 className="font-display font-bold text-[var(--voci-red)]">Mission</h3>
            <p className="mt-2 text-sm">
              Transformative programmes, mentorship, and community engagement that produce change-makers who
              deliver undeniable impact in every sphere of influence.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeader subtitle="VALUES" title="Six Core Values" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.name} className="rounded-xl border bg-white p-5 shadow-sm">
                <h4 className="font-display font-bold">{v.name}</h4>
                <p className="mt-1 text-sm text-[var(--voci-gray-text)]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <SectionHeader subtitle="SPHERES" title="Eight Spheres of Influence" />
          <div className="flex flex-wrap justify-center gap-2">
            {SPHERES.map((s) => (
              <span key={s} className="rounded-full bg-[var(--voci-dark-blue)] px-4 py-2 text-sm text-white">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <SectionHeader subtitle="WHAT WE DO" title="Key Initiatives" />
          <ul className="mx-auto max-w-2xl space-y-2">
            {INITIATIVES.map((i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-[var(--voci-gold)]">★</span> {i}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex justify-center gap-4">
          <Link href="/cohort-report"><Button variant="outline">Cohort 1 Report</Button></Link>
          <Link href="/leadership"><Button>Leadership Structure</Button></Link>
        </div>
      </section>
    </>
  );
}
