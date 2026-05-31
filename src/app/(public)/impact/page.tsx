import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { VideoFeature } from "@/components/marketing/video-feature";
import { StatCounter } from "@/components/marketing/stat-counter";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { BRAND } from "@/lib/content/brand";
import { Button } from "@/components/ui/button";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import {
  Users,
  Award,
  TrendingUp,
  Heart,
  BookOpen,
  Zap,
  CheckCircle,
  Star,
  ArrowRight,
} from "lucide-react";

export const metadata = { title: "Impact" };

const impactMetrics = [
  {
    icon: Users,
    value: "31",
    label: "Active Participants",
    desc: "Growing community of transformative leaders",
    color: "text-[var(--voci-blue)]",
  },
  {
    icon: Award,
    value: "15+",
    label: "Sessions Delivered",
    desc: "Transformative learning experiences",
    color: "text-[var(--voci-red)]",
  },
  {
    icon: TrendingUp,
    value: "4",
    label: "VOCI Hubs",
    desc: "Sector-focused impact networks",
    color: "text-[var(--voci-gold)]",
  },
  {
    icon: BookOpen,
    value: "31",
    label: "Reading Challenge",
    desc: "Intellectual growth commitment",
    color: "text-purple-600",
  },
];

const successStories = [
  {
    quote:
      "Session 1 helped me articulate three unique abilities I had never named before. My personal vision started that day. Now I see myself as more than just a student.",
    author: "Sarah M.",
    role: "Cohort 1 Member, MUT",
    impact: "Discovered personal vision & unique value proposition",
    icon: Zap,
  },
  {
    quote:
      "The Power of Words changed how I frame every presentation. Precision is now non-negotiable. I've started tutoring others in communication skills.",
    author: "James K.",
    role: "Cohort 1 Member, MUT",
    impact: "Became peer mentor & communication coach",
    icon: Star,
  },
  {
    quote:
      "VOCI helped me understand that leadership isn't about hierarchy—it's about service. I'm applying this as class rep and feeling more confident than ever.",
    author: "Grace L.",
    role: "Cohort 1 Member, MUT",
    impact: "Embraced servant leadership mindset",
    icon: Heart,
  },
];

const communityEngagement = [
  {
    metric: "15+",
    label: "Workshops & trainings",
    desc: "Held with CBOs, churches, and community groups",
  },
  {
    metric: "4",
    label: "VOCI Circles",
    desc: "Peer mentorship networks with 50+ members",
  },
  {
    metric: "100+",
    label: "Young professionals engaged",
    desc: "In initial YPN outreach and networking",
  },
  {
    metric: "5",
    label: "Partnership agreements",
    desc: "Signed MoUs with key organizations",
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        title="Impact & Outcomes"
        subtitle={`${COHORT_REPORT.cohort} · ${COHORT_REPORT.campus}`}
        image={BRAND.aboutImage}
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
          <div className="grid gap-4 md:grid-cols-4">
            {impactMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="rounded-3xl bg-white p-6 shadow-lg border border-[var(--voci-blue)]/10"
                  style={{ animationDelay: `${idx * 0.05}s` }}
                >
                  <div className="inline-flex items-center justify-center rounded-2xl bg-[var(--voci-blue)]/10 p-3 mb-4 text-[var(--voci-blue)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <StatCounter end={metric.value} label="" bare className="text-[var(--voci-dark-blue)]" />
                  <p className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{metric.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="RESULTS"
            subtitleClass="text-[var(--voci-blue)]"
            title="Measurable Impact in Motion"
            description="Tracking transformation across leadership, communication, and community engagement"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactMetrics.map((metric, idx) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.label}
                  className="animate-fade-in-up card-hover group"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="rounded-2xl bg-gradient-to-br from-[var(--voci-light-blue)]/30 to-white border-2 border-gray-200 p-6 text-center h-full group-hover:border-[var(--voci-blue)]/50 group-hover:shadow-xl transition-all">
                    <div className="p-3 rounded-lg bg-white w-fit mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className={`w-8 h-8 ${metric.color}`} />
                    </div>
                    <p className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">
                      {metric.value}
                    </p>
                    <p className="font-bold text-[var(--voci-dark-blue)] mt-2">{metric.label}</p>
                    <p className="text-sm text-[var(--voci-gray-text)] mt-1">{metric.desc}</p>
                  </div>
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
              videoSrc="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
              posterSrc={BRAND.aboutImage}
              ctaText="Watch the impact story"
              ctaHref="/cohort-report"
            />
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)]/20 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="TESTIMONIALS"
            subtitleClass="text-[var(--voci-gold)]"
            title="Stories of Transformation"
            description="Hear directly from participants how VOCI has impacted their lives and leadership"
            className="mb-16"
          />

          <div className="grid md:grid-cols-3 gap-6">
            {successStories.map((story, idx) => {
              const Icon = story.icon;
              return (
                <div key={story.author} className="animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <TestimonialCard
                    quote={story.quote}
                    author={story.author}
                    role={story.role}
                    impact={story.impact}
                    icon={<Icon className="w-6 h-6" />}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Engagement Stats */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="ECOSYSTEM"
            subtitleClass="text-[var(--voci-red)]"
            title="Beyond the Campus: Community Impact"
            description="VOCI's reach extends into partnerships, networks, and grassroots initiatives"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {communityEngagement.map((item, idx) => (
              <div
                key={item.label}
                className="animate-fade-in-up card-hover group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="rounded-2xl bg-gradient-to-br from-[var(--voci-light-blue)]/30 to-white border-2 border-[var(--voci-blue)]/20 p-6 text-center h-full group-hover:border-[var(--voci-blue)]/50 group-hover:shadow-lg transition-all">
                  <p className="font-display text-3xl font-bold text-[var(--voci-blue)]">
                    {item.metric}
                  </p>
                  <p className="font-bold text-[var(--voci-dark-blue)] mt-3">{item.label}</p>
                  <p className="text-sm text-[var(--voci-gray-text)] mt-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Pillars Impact */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)]/20 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="LEARNING OUTCOMES"
            subtitleClass="text-[var(--voci-gold)]"
            title="Impact Across Three Pillars"
            description="How VOCI's curriculum transforms communication, branding, and leadership"
            className="mb-16"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Effective Communication",
                outcomes: [
                  "Articulated personal vision and unique abilities",
                  "Improved public speaking confidence",
                  "Mastered vocal dynamics and audience engagement",
                  "Built active listening and feedback skills",
                ],
                color: "border-[var(--voci-blue)]",
                icon: "💬",
              },
              {
                title: "Personal Branding",
                outcomes: [
                  "Defined authentic value propositions",
                  "Optimized digital footprints",
                  "Built professional networks",
                  "Created compelling personal narratives",
                ],
                color: "border-[var(--voci-red)]",
                icon: "⭐",
              },
              {
                title: "Principled Leadership",
                outcomes: [
                  "Embraced servant leadership mindset",
                  "Developed ethical decision-making",
                  "Built team management skills",
                  "Committed to societal transformation",
                ],
                color: "border-[var(--voci-gold)]",
                icon: "👑",
              },
            ].map((pillar, idx) => (
              <div
                key={pillar.title}
                className="animate-fade-in-up card-hover"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className={`rounded-2xl border-2 ${pillar.color} bg-white p-8 h-full hover:shadow-lg transition-all`}>
                  <div className="text-3xl mb-4">{pillar.icon}</div>
                  <h4 className="font-display text-xl font-bold text-[var(--voci-dark-blue)] mb-4">
                    {pillar.title}
                  </h4>
                  <ul className="space-y-3">
                    {pillar.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-3 items-start">
                        <CheckCircle className="w-5 h-5 text-current flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-[var(--voci-gray-text)]">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PartnersMarquee title="COLLABORATORS" />

      {/* Full Report CTA */}
      <section className="py-20 bg-gradient-to-r from-[var(--voci-blue)] via-[var(--voci-dark-blue)] to-[#1a3a52]">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20 p-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 animate-slide-in-down">
              Comprehensive Progress Report
            </h2>
            <p className="text-lg text-white/90 mb-8 leading-relaxed animate-fade-in-up">
              Full chronological journey Jan–April 2026 — curriculum implementation, VOCI Hubs, challenges, and the way forward for Cohort 2 and community expansion.
            </p>

            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Link href="/cohort-report">
                <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white hover:shadow-2xl transition-all duration-300">
                  Read Full Report <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="btn-pill px-8 text-white border-white hover:bg-white/10">
                  Share Feedback
                </Button>
              </Link>
            </div>

            <p className="text-white/70 text-sm mt-8 italic">
              Staff: export live metrics from the{" "}
              <Link href="/admin/impact" className="text-[var(--voci-gold)] font-semibold hover:underline">
                admin impact dashboard
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
