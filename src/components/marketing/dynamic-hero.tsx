"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND } from "@/lib/content/brand";
import { Button } from "@/components/ui/button";
import { StatCounter } from "@/components/marketing/stat-counter";
import { ArrowRight, Sparkles } from "lucide-react";

const HERO_STATS = [
  { label: "Programs", end: "5+", detail: "Focused learning paths for rising leaders." },
  { label: "Curriculum Pillars", end: 3, detail: "Communication, branding, and leadership." },
  { label: "Leaders Trained", end: "31+", detail: "Growing cohorts with measurable impact." },
];

export function DynamicHero({
  backgroundImage = BRAND.heroImageFallback,
  backgroundImages = [],
  videoUrl,
}: {
  backgroundImage?: string;
  backgroundImages?: string[];
  videoUrl?: string;
}) {
  const [loaded] = useState(true);
  const [offset, setOffset] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slideImages = backgroundImages.length ? backgroundImages : [backgroundImage];
  const activeImage = slideImages[currentSlide % slideImages.length] ?? backgroundImage;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || slideImages.length < 2) return;

    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 6000);

    const onScroll = () => setOffset(window.scrollY * 0.18);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [slideImages.length]);

  return (
    <section className="relative min-h-[88vh] overflow-hidden">
      {videoUrl ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
        />
      ) : (
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
          style={{
            backgroundImage: `url(${activeImage})`,
            transform: `translateY(${offset}px) scale(1.05)`,
            filter: "saturate(1.05)",
          }}
          aria-hidden
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(20,33,61,0.88) 0%, rgba(0,123,255,0.55) 55%, rgba(20,33,61,0.75) 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-6xl flex-col justify-center px-4 py-28 text-center">
        <div className={`transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="mx-auto flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white/90 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-[var(--voci-gold)]" />
              Powered by real VOCI community photos, stories, and leadership moments
            </div>
            {!videoUrl && (
              <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-sm">
                Highlight video coming soon
              </span>
            )}
          </div>

          <h1 className="mt-8 font-display text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Leadership is not a title. <span className="text-[var(--voci-gold)]">It is the courage to speak up.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-white/85 md:text-xl">
            VOCI equips young leaders with communication mastery, authentic personal branding, and principled influence through real community experiences.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/apply">
              <Button size="lg" className="btn-pill bg-[var(--voci-red)] px-8 text-white hover:opacity-90">
                Join Us <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/programs">
              <Button
                variant="outline"
                size="lg"
                className="btn-pill border-white px-8 text-white hover:bg-white hover:text-[var(--voci-dark-blue)]"
              >
                Explore Programs
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {slideImages.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show hero slide ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${index === currentSlide ? "w-8 bg-[var(--voci-gold)]" : "w-2.5 bg-white/60 hover:bg-white/90"}`}
            />
          ))}
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {HERO_STATS.map((s, i) => (
            <div
              key={s.label}
              className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <StatCounter end={s.end} label={s.label} bare className="text-white [&_p]:text-white/70" />
              <p className="mt-2 text-xs text-white/70">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
