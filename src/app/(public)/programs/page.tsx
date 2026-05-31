import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { ProgramTabs } from "@/components/marketing/program-tabs";
import { StatCounter } from "@/components/marketing/stat-counter";
import { VideoFeature } from "@/components/marketing/video-feature";
import { CURRICULUM_PILLARS, EXPANSION_PROGRAMS, INITIATIVES } from "@/lib/content/programs-detail";
import { Button } from "@/components/ui/button";
import {
  Megaphone,
  Users,
  Crown,
  Lightbulb,
  Award,
  BookOpen,
  Zap,
  ArrowRight,
  CheckCircle,
  Target,
} from "lucide-react";

export const metadata = { title: "Programs" };

const pillarIcons: Record<string, any> = {
  communication: Megaphone,
  branding: Award,
  leadership: Crown,
};

const pillarColors: Record<string, { bg: string; border: string; icon: string }> = {
  blue: { bg: "bg-blue-50", border: "border-[var(--voci-blue)]", icon: "text-[var(--voci-blue)]" },
  red: { bg: "bg-red-50", border: "border-[var(--voci-red)]", icon: "text-[var(--voci-red)]" },
  gold: { bg: "bg-yellow-50", border: "border-[var(--voci-gold)]", icon: "text-[var(--voci-gold)]" },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Transformative Programs"
        subtitle="Five expansion sectors united by three core pillars — campus cohort to global partnerships."
      >
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/apply">
            <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
              Apply for Cohort 2
            </Button>
          </Link>
          <Link href="/partner">
            <Button variant="outline" size="lg" className="btn-pill px-8 border-white text-white hover:bg-white hover:text-[var(--voci-dark-blue)]">
              Partner with us
            </Button>
          </Link>
        </div>
      </PageHero>

      <section className="py-12 bg-[var(--voci-blue)]/5">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-lg border border-[var(--voci-blue)]/10">
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--voci-gold)] font-semibold mb-3">Core Pillars</p>
              <p className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">3</p>
              <p className="mt-3 text-[var(--voci-gray-text)]">Communication, branding, and principled leadership for every learning journey.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-lg border border-[var(--voci-blue)]/10">
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--voci-gold)] font-semibold mb-3">Program Sectors</p>
              <p className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">5</p>
              <p className="mt-3 text-[var(--voci-gray-text)]">Campus cohorts, community impact, policy advocacy, creative entrepreneurship, and executive influence.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-lg border border-[var(--voci-blue)]/10">
              <p className="text-sm uppercase tracking-[0.2em] text-[var(--voci-gold)] font-semibold mb-3">Partner-ready</p>
              <p className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">Tailored</p>
              <p className="mt-3 text-[var(--voci-gray-text)]">Flexible delivery for schools, organizations, churches, and youth networks.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="HOW IT WORKS"
            subtitleClass="text-[var(--voci-blue)]"
            title="A three-stage journey from discovery to leadership impact"
            description="Every VOCI program is designed to move participants from clarity and confidence to real-world influence and community change."
            className="mb-16"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Discover",
                description: "Clarify your voice, values, and influence through peer-led cohort sessions.",
                icon: Users,
              },
              {
                title: "Develop",
                description: "Practice communication, branding, and leadership in real projects and mentorship.",
                icon: BookOpen,
              },
              {
                title: "Lead",
                description: "Apply your skills with confidence in community, campus, and partnership forums.",
                icon: Award,
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="rounded-3xl border border-[var(--voci-blue)]/10 bg-[var(--voci-light-blue)]/80 p-8 shadow-sm">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--voci-blue)]/10 text-[var(--voci-blue)] mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-3">{step.title}</h3>
                  <p className="text-[var(--voci-gray-text)]">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--voci-light-blue)]">
        <div className="mx-auto max-w-6xl px-4">
          <VideoFeature
            title="Experience the VOCI program story"
            description="Watch how young leaders move from self-discovery to confident, values-led action in the VOCI learning journey."
            videoSrc="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
            posterSrc="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=1200"
            ctaText="Watch the classroom story"
            ctaHref="/partner"
          />
        </div>
      </section>

      {/* Explore the Pillars Section */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)]/50 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="EXPLORE"
            subtitleClass="text-[var(--voci-red)]"
            title="Choose the pillar that matches your next breakthrough"
            description="Interactive program guidance to help you discover the best learning path for your goals."
            className="mb-16"
          />
          <ProgramTabs />
        </div>
      </section>

      {/* Core Curriculum Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="CORE CURRICULUM"
            subtitleClass="text-[var(--voci-blue)]"
            title="Three Pillars That Transform"
            description="Progressive modules designed for immediate practical application and lasting impact"
            className="mb-16"
          />

          <div className="space-y-8">
            {CURRICULUM_PILLARS.map((p, idx) => {
              const Icon = pillarIcons[p.id] || Lightbulb;
              const colors = pillarColors[p.color];
              return (
                <div
                  key={p.id}
                  id={p.id}
                  className={`animate-fade-in-up scroll-mt-24 rounded-2xl border-2 ${colors.border} ${colors.bg} p-8 shadow-lg hover:shadow-xl transition-all duration-300`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-white border-2 ${colors.border}`}>
                      <Icon className={`w-8 h-8 ${colors.icon}`} />
                    </div>
                    <h3 className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">
                      {p.title}
                    </h3>
                  </div>
                  <p className="text-[var(--voci-gray-text)] text-lg leading-relaxed mb-6">{p.summary}</p>
                  
                  <div className="grid sm:grid-cols-2 gap-3">
                    {p.features.map((f) => (
                      <div key={f} className="flex gap-3 items-start">
                        <CheckCircle className="w-5 h-5 text-current flex-shrink-0 mt-0.5" />
                        <span className="text-[var(--voci-gray-text)]">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Program Overview Section */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)]/20 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="EXPANSION"
            subtitleClass="text-[var(--voci-red)]"
            title="Five Expansion Program Sectors"
            description="Tailored leadership development for every context and audience"
            className="mb-16"
          />

          <div className="grid gap-8 md:grid-cols-2">
            {EXPANSION_PROGRAMS.map((p, idx) => (
              <div
                key={p.slug}
                className="animate-fade-in-up card-hover group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="rounded-2xl bg-white border-2 border-gray-200 p-8 h-full hover:border-[var(--voci-blue)]/50 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-xs font-bold text-[var(--voci-gold)] tracking-widest uppercase">Program</p>
                      <h4 className="font-display text-xl font-bold text-[var(--voci-dark-blue)] mt-1">
                        {p.title}
                      </h4>
                    </div>
                  </div>
                  
                  <p className="text-sm font-semibold text-[var(--voci-blue)] mb-4">{p.theme}</p>
                  
                  <div className="space-y-3 mb-6">
                    <p className="text-xs text-[var(--voci-gray-text)] font-medium">
                      <span className="font-bold">Delivery:</span> {p.delivery}
                    </p>
                    
                    <div>
                      <p className="text-xs font-bold text-[var(--voci-dark-blue)] mb-2">Core Modules:</p>
                      <ul className="space-y-1">
                        {p.modules.map((m) => (
                          <li key={m} className="flex gap-2 text-sm text-[var(--voci-gray-text)]">
                            <span className="text-[var(--voci-gold)]">→</span>
                            <span>{m}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <Link href="/partner" className="inline-flex items-center gap-2 text-sm font-bold text-[var(--voci-blue)] hover:text-[var(--voci-red)] transition-colors">
                    Request partnership <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="BEYOND CLASSROOM"
            subtitleClass="text-[var(--voci-gold)]"
            title="Complementary Initiatives"
            description="Building a comprehensive ecosystem of learning, engagement, and transformation"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INITIATIVES.map((initiative, idx) => (
              <div
                key={initiative}
                className="animate-fade-in-up card-hover group"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="rounded-2xl bg-gradient-to-br from-[var(--voci-light-blue)] to-white border-2 border-[var(--voci-blue)]/20 p-6 h-full group-hover:border-[var(--voci-blue)]/50 group-hover:shadow-lg transition-all">
                  <div className="p-3 rounded-lg bg-white w-fit mb-4 group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6 text-[var(--voci-blue)]" />
                  </div>
                  <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-2">
                    {initiative}
                  </h4>
                  <p className="text-sm text-[var(--voci-gray-text)]">
                    Engaging opportunities to apply skills, build community, and drive meaningful change.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[var(--voci-dark-blue)] to-[#1a3a52]">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-in-down">
            Ready to Transform Through Leadership?
          </h2>
          <p className="text-lg text-white/90 mb-10 leading-relaxed animate-fade-in-up">
            Whether you&apos;re a high school student, campus executive, or professional seeking growth, VOCI has a program designed for your journey. Join a community of transformative leaders today.
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <Link href="/apply">
              <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white hover:shadow-2xl transition-all duration-300">
                Apply for Cohort 2 <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="btn-pill px-8 text-white border-white hover:bg-[var(--voci-red)]">
                Request Partnership
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
