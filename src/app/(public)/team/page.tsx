import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { EXECUTIVE_TEAM } from "@/lib/content/governance";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Our Team" };

export default function TeamPage() {
  return (
    <>
      <PageHero
        title="Our Transformative Leadership"
        subtitle="Meet the visionaries guiding VOCI and explore our strategic roadmap for global impact."
      />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <SectionHeader
          subtitle="EXECUTIVE LEADERSHIP"
          subtitleClass="text-[var(--voci-red)]"
          title="The Core Visionaries Driving VOCI's Mission"
        />
        <div className="mx-auto grid max-w-md gap-8">
          {EXECUTIVE_TEAM.map((m) => (
            <div key={m.name} className="rounded-2xl bg-[var(--voci-light-blue)] p-8 text-center shadow-sm">
              <Image
                src={m.image}
                alt={m.name}
                width={120}
                height={120}
                className="mx-auto rounded-full border-4 border-[var(--voci-blue)]"
              />
              <h3 className="mt-4 font-display text-xl font-bold">{m.name}</h3>
              <p className="text-sm font-bold text-[var(--voci-red)]">{m.title}</p>
              <p className="mt-3 text-sm text-[var(--voci-gray-text)]">{m.bio}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-[var(--voci-dark-blue)] p-8 text-center text-white">
          <h3 className="font-display text-xl font-bold">Join the movement</h3>
          <p className="mt-2 text-sm text-white/80">
            Cohort 2 recruitment and ELT expansion — apply or partner with VOCI.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/apply"><Button className="btn-pill bg-[var(--voci-red)]">Apply</Button></Link>
            <Link href="/leadership"><Button variant="outline" className="border-white text-white">Governance</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}
