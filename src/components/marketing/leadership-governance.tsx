import Link from "next/link";
import { StorageImage } from "@/components/ui/storage-image";
import {
  GOVERNANCE_TIERS,
  GOVERNANCE_PRINCIPLES,
} from "@/lib/content/governance";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { Button } from "@/components/ui/button";
import {
  Scale,
  Heart,
  Users,
  TrendingUp,
  Globe2,
  Building2,
  MapPin,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const PRINCIPLE_ICONS = [Heart, Scale, Users, TrendingUp] as const;

const TIER_ACCENT = [
  "from-[var(--voci-gold)]/20 to-transparent border-[var(--voci-gold)]",
  "from-[var(--voci-blue)]/15 to-transparent border-[var(--voci-blue)]",
  "from-[var(--voci-red)]/10 to-transparent border-[var(--voci-red)]",
  "from-[var(--voci-dark-blue)]/10 to-transparent border-[var(--voci-dark-blue)]",
] as const;

const TIER_ICONS = [Globe2, Building2, MapPin, GraduationCap] as const;

export function LeadershipGovernance({
  heroPortraits,
}: {
  heroPortraits: string[];
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[var(--voci-light-blue)] to-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="section-subtitle text-[var(--voci-red)]">PHILOSOPHY</p>
              <h2 className="mt-2 font-display text-4xl font-bold text-[var(--voci-dark-blue)]">
                How VOCI leads with purpose
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[var(--voci-gray-text)]">
                From {COHORT_REPORT.campus} to a global movement — decentralized, principled, and accountable.
                Our four-tier model scales impact while keeping chapters rooted in servant leadership.
              </p>
            </div>
            {heroPortraits.length > 0 && (
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {heroPortraits.slice(0, 6).map((src, i) => (
                  <div
                    key={`${src}-${i}`}
                    className={cn(
                      "overflow-hidden rounded-2xl shadow-md",
                      i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" : "aspect-square"
                    )}
                  >
                    <StorageImage
                      src={src}
                      alt="VOCI cohort session"
                      className="h-full w-full object-cover"
                      width={i === 0 ? 640 : 320}
                      height={i === 0 ? 480 : 320}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GOVERNANCE_PRINCIPLES.map((p, i) => {
              const Icon = PRINCIPLE_ICONS[i] ?? Heart;
              return (
                <div
                  key={p.title}
                  className="group rounded-2xl border border-[var(--voci-border)] bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <div className="mb-4 inline-flex rounded-xl bg-[var(--voci-blue)]/10 p-3 text-[var(--voci-blue)] transition group-hover:bg-[var(--voci-gold)]/20 group-hover:text-[var(--voci-gold)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-[var(--voci-dark-blue)]">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--voci-gray-text)]">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="section-subtitle text-[var(--voci-blue)]">STRUCTURE</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--voci-dark-blue)] md:text-4xl">
            Four-tier governance model
          </h2>
          <p className="mt-3 max-w-2xl text-[var(--voci-gray-text)]">
            Each tier has clear scope, accountability, and roles — from global vision to campus delivery.
          </p>

          <div className="relative mt-12 space-y-0">
            <div
              className="absolute left-6 top-8 bottom-8 hidden w-0.5 bg-gradient-to-b from-[var(--voci-gold)] via-[var(--voci-blue)] to-[var(--voci-dark-blue)] md:block"
              aria-hidden
            />
            {GOVERNANCE_TIERS.map((t, i) => {
              const Icon = TIER_ICONS[i] ?? Globe2;
              const accent = TIER_ACCENT[i] ?? TIER_ACCENT[0];
              const isLocal = t.tier === 4;
              return (
                <article
                  key={t.tier}
                  className={cn(
                    "relative md:pl-16",
                    i > 0 && "mt-6"
                  )}
                >
                  <div
                    className={cn(
                      "hidden md:flex absolute left-3 top-8 h-6 w-6 items-center justify-center rounded-full border-2 bg-white text-xs font-bold",
                      isLocal ? "border-[var(--voci-gold)] text-[var(--voci-gold)]" : "border-[var(--voci-blue)] text-[var(--voci-blue)]"
                    )}
                  >
                    {t.tier}
                  </div>
                  <div
                    className={cn(
                      "overflow-hidden rounded-3xl border-l-4 bg-gradient-to-r p-6 shadow-sm md:p-8",
                      accent,
                      isLocal && "ring-2 ring-[var(--voci-gold)]/30"
                    )}
                  >
                    <div className="flex flex-wrap items-start gap-4">
                      <div className="rounded-2xl bg-white/80 p-3 shadow-sm">
                        <Icon className="h-7 w-7 text-[var(--voci-dark-blue)]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-[var(--voci-dark-blue)] px-3 py-1 text-xs font-bold text-white">
                            Tier {t.tier}
                          </span>
                          <span className="rounded-full bg-[var(--voci-light-blue)] px-3 py-1 text-xs font-semibold text-[var(--voci-blue)]">
                            {t.scope}
                          </span>
                          {isLocal && (
                            <span className="rounded-full bg-[var(--voci-gold)]/20 px-3 py-1 text-xs font-semibold text-[var(--voci-dark-blue)]">
                              Active at MUT
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-display text-xl font-bold text-[var(--voci-dark-blue)] md:text-2xl">
                          {t.body}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--voci-gray-text)] md:text-base">
                          {t.function}
                        </p>
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {t.roles.map((r) => (
                        <span
                          key={r}
                          className="rounded-full border border-[var(--voci-border)] bg-white/90 px-3 py-1.5 text-xs font-medium text-[var(--voci-dark-blue)] shadow-sm"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[var(--voci-dark-blue)] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[var(--voci-gold)]">
            {COHORT_REPORT.cohort}
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold md:text-3xl">
            MUT operates at Tier 4 — Local Chapter Teams
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/85 md:text-base">
            National and global tiers activate as VOCI scales per our Public Profile roadmap toward 2035.
            Meet the people leading Cohort 1 on campus today.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/team">
              <Button className="btn-pill gap-2 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
                Meet our team
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/cohort-report">
              <Button variant="outline" className="btn-pill border-white text-white hover:bg-white/10">
                Cohort 1 report
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
