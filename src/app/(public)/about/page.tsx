import { Card } from "@/components/ui/card";
import { SITE } from "@/lib/constants";
import { SPHERES } from "@/lib/types";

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
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-[var(--voci-navy)]">About VOCI</h1>
      <p className="mt-4 max-w-3xl text-lg text-[var(--voci-navy)]/80">
        {SITE.fullName} is a transformative movement dedicated to revolutionising communication and leadership.
        Founded in Murang&apos;a, Kenya, we equip students, emerging leaders, and communities to speak with purpose,
        integrity, and vision.
      </p>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Vision & Mission</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="font-semibold text-[var(--voci-gold)]">Vision</h3>
            <p className="mt-2 text-sm">
              To empower individuals to identify their full potential and sphere of influence — equipping them with
              exceptional communication, authentic personal branding, and principled leadership.
            </p>
          </Card>
          <Card>
            <h3 className="font-semibold text-[var(--voci-gold)]">Mission</h3>
            <p className="mt-2 text-sm">
              Transformative programmes, mentorship, and community engagement that develop a network of change-makers
              who deliver undeniable impact in every sphere of influence.
            </p>
          </Card>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Core values</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v) => (
            <Card key={v.name}>
              <h3 className="font-semibold">{v.name}</h3>
              <p className="mt-1 text-sm text-[var(--voci-navy)]/70">{v.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold">Eight spheres of influence</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {SPHERES.map((s) => (
            <span
              key={s}
              className="rounded-full border border-[var(--voci-navy)]/20 bg-white px-4 py-2 text-sm font-medium"
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
