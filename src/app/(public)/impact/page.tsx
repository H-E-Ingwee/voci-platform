import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { VideoFeature } from "@/components/marketing/video-feature";
import { StatCounter } from "@/components/marketing/stat-counter";
import { ImpactTestimonials } from "@/components/marketing/impact-testimonials";
import { DarkCtaBand } from "@/components/marketing/sections/dark-cta-band";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { BRAND } from "@/lib/content/brand";
import { Button } from "@/components/ui/button";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import { publicPageMetadata } from "@/lib/seo/metadata";
import {
  Users,
  Award,
  TrendingUp,
  BookOpen,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

export const metadata = publicPageMetadata(
  "Impact & Outcomes",
  "Measurable outcomes from VOCI Cohort 1 — sessions, hubs, reading challenge, and participant transformation at MUT."
);

const impactMetrics = [
  {
    icon: Users,
    value: "31",
    label: "Active Participants",
    desc: "Growing community of transformative leaders",
  },
  {
    icon: Award,
    value: "15+",
    label: "Sessions Delivered",
    desc: "Transformative learning experiences",
  },
  {
    icon: TrendingUp,
    value: "4",
    label: "VOCI Hubs",
    desc: "Sector-focused impact networks",
  },
  {
    icon: BookOpen,
    value: "31",
    label: "Reading Challenge",
    desc: "Intellectual growth commitment",
  },
];

const communityEngagement = [
  { metric: "15+", label: "Workshops & trainings", desc: "Held with CBOs, churches, and community groups" },
  { metric: "4", label: "VOCI Circles", desc: "Peer mentorship networks with 50+ members" },
  { metric: "100+", label: "Young professionals engaged", desc: "In initial YPN outreach and networking" },
  { metric: "5", label: "Partnership agreements", desc: "Signed MoUs with key organizations" },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        title="Impact & Outcomes"
        subtitle={`${COHORT_REPORT.cohort} · ${COHORT_REPORT.campus}`}
        image={BRAND.aboutImageFallback}
      >
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/programs">
            <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
              Explore Programs
            </Button>
          </Link>
          <Link href="/apply">
            <Button variant="outline" size="lg" className="btn-pill px-8 border-white text-white hover:bg-white hover:text-[var(--voci-dark-blue)]">
              Join a cohort
            </Button>
          </Link>
        </div>
      </PageHero>

      <section className="py-12 bg-[var(--voci-light-blue)]/30">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="card-hover rounded-3xl border border-[var(--voci-blue)]/10 bg-white p-6 shadow-lg"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="mb-4 inline-flex items-center justify-center rounded-2xl bg-[var(--voci-blue)]/10 p-3 text-[var(--voci-blue)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">{metric.value}</p>
                  <p className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{metric.label}</p>
                  <p className="mt-1 text-sm text-[var(--voci-gray-text)]">{metric.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--voci-blue)]/5">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-10 xl:grid-cols-[0.95fr_1.05fr] items-start">
            <div className="space-y-6 rounded-3xl bg-white p-10 shadow-xl border border-white/60">
              <p className="section-subtitle text-[var(--voci-gold)]">PROOF</p>
              <h2 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">
                Stories and data that show how people grow with VOCI.
              </h2>
              <p className="text-[var(--voci-gray-text)] leading-relaxed text-lg">
                The strongest proof is both qualitative and quantitative. This section brings together measurable metrics and participant stories that reflect long-term transformation.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <StatCounter end="15+" label="Sessions Delivered" />
                <StatCounter end="4" label="VOCI Hubs" />
                <StatCounter end="31+" label="Members Engaged" />
                <StatCounter end="100+" label="Peer Connections" />
              </div>
            </div>
            <VideoFeature
              title="Member story: confidence, clarity, and leadership"
              description="Watch a participant describe the moment they shifted from hesitant to influential through the VOCI programme."
              posterSrc={BRAND.aboutImageFallback}
              ctaText="Read cohort report"
              ctaHref="/cohort-report"
            />
          </div>
        </div>
      </section>

      <ImpactTestimonials />

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="ECOSYSTEM"
            subtitleClass="text-[var(--voci-red)]"
            title="Beyond the Campus: Community Impact"
            description="VOCI's reach extends into partnerships, networks, and grassroots initiatives"
            className="mb-16"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {communityEngagement.map((item) => (
              <div key={item.label} className="rounded-2xl border-2 border-[var(--voci-border)] bg-gradient-to-br from-[var(--voci-light-blue)]/30 to-white p-6 text-center">
                <p className="font-display text-3xl font-bold text-[var(--voci-blue)]">{item.metric}</p>
                <h4 className="mt-2 font-display font-bold text-[var(--voci-dark-blue)]">{item.label}</h4>
                <p className="mt-2 text-sm text-[var(--voci-gray-text)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersMarquee title="COLLABORATORS" />

      <DarkCtaBand
        title="Comprehensive Progress Report"
        description="Full chronological journey Jan–April 2026 — curriculum implementation, VOCI Hubs, challenges, and the way forward for Cohort 2 and community expansion."
        primaryHref="/cohort-report"
        primaryLabel="Read Full Report"
        secondaryHref="/contact"
        secondaryLabel="Share Feedback"
      />
    </>
  );
}
