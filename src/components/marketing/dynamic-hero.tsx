"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/content/brand";
import { Button } from "@/components/ui/button";
import { StatCounter } from "@/components/marketing/stat-counter";
import { ArrowRight, Sparkles } from "lucide-react";

const HERO_STATS = [
  {
    label: "Programs",
    value: "5+",
    detail: "Focused learning paths for rising leaders.",
  },
  {
    label: "Curriculum Pillars",
    value: "3",
    detail: "Communication, branding, and leadership.",
  },
  {
    label: "Leaders Trained",
    value: "31+",
    detail: "Growing cohorts with measurable impact.",
  },
];

export function DynamicHero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BRAND.heroImage})` }}
        aria-hidden="true"
      />
      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-28 text-center">
        <div className={`transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="mx-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-[var(--voci-gold)]" />
            Empowering voices with clarity, confidence, and purpose
          </div>

          <h1 className="mt-8 font-display text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Leadership is not a title. <span className="text-[var(--voci-gold)]">It is the courage to speak up.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-white/85 leading-relaxed md:text-xl">
            VOCI equips young leaders with communication mastery, authentic personal branding, and principled influence so they can lead change in classrooms, communities, and beyond.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/apply">
              <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
                Apply Now <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button variant="outline" size="lg" className="btn-pill px-8 border-white text-white hover:bg-white hover:text-[var(--voci-dark-blue)]">
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>

        <div className={`mt-14 grid gap-4 sm:grid-cols-3 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} transition-all duration-700 delay-150`}>
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl shadow-black/10 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--voci-gold)] font-semibold">
                {stat.label}
              </p>
              <div className="mt-4 text-white">
                <StatCounter end={stat.value} label="" bare className="text-white p-0" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center text-white/80">
        <div className="animate-slide-up text-sm">Scroll to discover the movement</div>
      </div>
    </section>
  );
}
