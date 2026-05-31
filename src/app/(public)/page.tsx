import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/marketing/section-header";
import { BRAND } from "@/lib/content/brand";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { CURRICULUM_PILLARS } from "@/lib/content/programs-detail";
import { SITE } from "@/lib/constants";
import {
  Sparkles,
  Heart,
  Target,
  Users,
  Zap,
  Lightbulb,
  Globe,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const values = [
  {
    name: "Integrity",
    desc: "Honest and authentic action",
    color: "text-[var(--voci-blue)]",
    icon: CheckCircle,
    bg: "bg-blue-50",
  },
  {
    name: "Excellence",
    desc: "Highest standards always",
    color: "text-[var(--voci-red)]",
    icon: Sparkles,
    bg: "bg-red-50",
  },
  {
    name: "Empowerment",
    desc: "Unlock potential for growth",
    color: "text-[var(--voci-gold)]",
    icon: Zap,
    bg: "bg-yellow-50",
  },
  {
    name: "Impact",
    desc: "Measurable positive change",
    color: "text-[var(--voci-dark-blue)]",
    icon: Target,
    bg: "bg-slate-50",
  },
  {
    name: "Collaboration",
    desc: "Supportive, influential networks",
    color: "text-[var(--voci-blue)]",
    icon: Users,
    bg: "bg-blue-50",
  },
  {
    name: "Creativity",
    desc: "Innovative communication",
    color: "text-[var(--voci-red)]",
    icon: Lightbulb,
    bg: "bg-red-50",
  },
];

const spheres = [
  {
    title: "Government",
    desc: "Raising voices in civic spaces",
    icon: "🏛️",
  },
  {
    title: "Economics",
    desc: "Empowering entrepreneurship",
    icon: "💼",
  },
  {
    title: "Science & Technology",
    desc: "Innovation through communication",
    icon: "🚀",
  },
  {
    title: "Church & Faith",
    desc: "Values-driven leadership",
    icon: "✨",
  },
  {
    title: "Family",
    desc: "Strengthening relationships",
    icon: "👨‍👩‍👧‍👦",
  },
  {
    title: "Education",
    desc: "Transforming learning spaces",
    icon: "📚",
  },
  {
    title: "Communication & Media",
    desc: "Narrative shaping power",
    icon: "📢",
  },
  {
    title: "Arts & Entertainment",
    desc: "Creative expression & influence",
    icon: "🎨",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BRAND.heroImage})` }}
        >
          <div className="hero-overlay absolute inset-0" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--voci-blue)] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-soft"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-[var(--voci-red)] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-soft" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 text-center">
          <div className="animate-fade-in-down">
            <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
              <Sparkles className="w-4 h-4 text-[var(--voci-gold)] mr-2" />
              <span className="text-sm font-semibold text-white">Welcome to VOCI Movement</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white mb-4">
              Your voice is your <span className="text-[var(--voci-gold)]">power</span>
            </h1>
            <p className="font-display text-2xl md:text-3xl font-bold text-white/90 mb-8">
              Use it to inspire, lead, and change the world
            </p>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {SITE.fullName} empowers transformative leaders through exceptional communication,
            authentic personal branding, and principled leadership rooted in timeless values.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link href="/programs">
              <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
                Explore Programs <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/apply">
              <Button size="lg" isPill className="px-8">
                Join Our Movement
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse">
          <div className="flex flex-col items-center gap-2">
            <span className="text-white/60 text-sm">Scroll to explore</span>
            <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-gradient-to-b from-white via-[var(--voci-light-blue)]/30 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="FOUNDATION"
            subtitleClass="text-[var(--voci-red)]"
            title="Who We Are & What We Do"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Vision Card */}
            <div className="animate-slide-in-left group">
              <div className="card-hover relative rounded-2xl bg-gradient-to-br from-[var(--voci-blue)]/10 to-[var(--voci-blue)]/5 p-8 border border-[var(--voci-blue)]/20 h-full">
                <div className="absolute top-6 right-6 p-3 rounded-xl bg-[var(--voci-blue)]/10 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6 text-[var(--voci-blue)]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--voci-blue)] mb-4">
                  Our Vision
                </h3>
                <p className="text-[var(--voci-gray-text)] leading-relaxed">
                  To empower individuals, especially leaders, to identify their full potential and sphere of influence, equipped with exceptional communication skills, authentic personal branding, and principled leadership capabilities to create meaningful impact across all spheres of life.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div className="animate-slide-in-right group" style={{ animationDelay: '0.2s' }}>
              <div className="card-hover relative rounded-2xl bg-gradient-to-br from-[var(--voci-red)]/10 to-[var(--voci-red)]/5 p-8 border border-[var(--voci-red)]/20 h-full">
                <div className="absolute top-6 right-6 p-3 rounded-xl bg-[var(--voci-red)]/10 group-hover:scale-110 transition-transform">
                  <Zap className="w-6 h-6 text-[var(--voci-red)]" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--voci-red)] mb-4">
                  Our Mission
                </h3>
                <p className="text-[var(--voci-gray-text)] leading-relaxed">
                  Empower students, emerging leaders, and society with the skills, values, and confidence to communicate effectively, build authentic personal brands, and lead with excellence through transformative programs, mentorship, and meaningful community engagement.
                </p>
              </div>
            </div>
          </div>

          {/* Key Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            {COHORT_REPORT.stats.slice(0, 3).map((stat, idx) => (
              <div
                key={stat.label}
                className="animate-scale-in card-hover text-center p-6 rounded-xl bg-white border border-[var(--voci-gold)]/20 shadow-sm"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <p className="font-display text-4xl font-bold text-[var(--voci-gold)]">{stat.value}</p>
                <p className="text-sm text-[var(--voci-gray-text)] mt-2 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] items-center">
            <div className="space-y-6">
              <p className="section-subtitle text-[var(--voci-red)]">WHY IT MATTERS</p>
              <h2 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">Leadership is not a title. It is the courage to speak up and create change.</h2>
              <p className="text-lg text-[var(--voci-gray-text)] leading-relaxed">
                Our young leaders face classrooms, clubs, and communities where confidence, clarity, and purpose are the difference between being heard and being overlooked. VOCI helps them build the skills, presence, and mindset that make every voice a force for good.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { title: "Voice", description: "From uncertainty to clarity through powerful communication training." },
                  { title: "Brand", description: "From invisible to memorable through authentic personal positioning." },
                  { title: "Leadership", description: "From status quo to service through principled leadership practice." },
                  { title: "Impact", description: "From talk to action through real-world community projects." },
                ].map((item) => (
                  <div key={item.title} className="rounded-3xl border border-[var(--voci-dark-blue)]/10 bg-[var(--voci-light-blue)]/80 p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--voci-dark-blue)] mb-2">{item.title}</p>
                    <p className="text-[var(--voci-gray-text)]">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-[var(--voci-blue)]/5 p-8 shadow-xl">
              <div className="space-y-6">
                <h3 className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">Your VOCI journey</h3>
                <ol className="space-y-5">
                  {[
                    { step: "Discover", detail: "Identify your voice, values and leadership potential." },
                    { step: "Develop", detail: "Practice communication, branding and leadership in trusted cohorts." },
                    { step: "Lead", detail: "Apply your influence through projects, mentorship, and public impact." },
                  ].map((item) => (
                    <li key={item.step} className="rounded-3xl bg-white p-5 border border-[var(--voci-dark-blue)]/10 shadow-sm">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--voci-gold)] mb-2">{item.step}</p>
                      <p className="text-[var(--voci-gray-text)]">{item.detail}</p>
                    </li>
                  ))}
                </ol>
                <div className="flex flex-wrap gap-3">
                  <Link href="/apply">
                    <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
                      Apply now
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline" size="lg" className="btn-pill px-8 text-[var(--voci-blue)] border-[var(--voci-blue)] hover:bg-[var(--voci-blue)]/10">
                      Talk with us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section-pattern py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="PRINCIPLES"
            subtitleClass="text-[var(--voci-blue)]"
            title="Six Core Values Guide Everything We Do"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.name}
                  className="animate-fade-in-up card-hover group"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  <div className={`rounded-2xl p-6 border border-gray-200 h-full transition-all ${value.bg}`}>
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${value.bg} group-hover:scale-110 transition-transform`}>
                        <Icon className={`w-6 h-6 ${value.color}`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-display font-bold text-lg text-[var(--voci-dark-blue)]">
                          {value.name}
                        </h4>
                        <p className="text-sm text-[var(--voci-gray-text)] mt-1">{value.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spheres of Influence Section */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)] to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="REACH"
            subtitleClass="text-[var(--voci-red)]"
            title="Eight Spheres of Influence"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {spheres.map((sphere, idx) => (
              <div
                key={sphere.title}
                className="animate-fade-in-up card-hover group"
                style={{ animationDelay: `${idx * 0.06}s` }}
              >
                <div className="rounded-xl bg-white p-6 border border-gray-200 h-full text-center hover:border-[var(--voci-gold)]/50">
                  <div className="text-4xl mb-3 group-hover:scale-125 transition-transform inline-block">
                    {sphere.icon}
                  </div>
                  <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-2">
                    {sphere.title}
                  </h4>
                  <p className="text-sm text-[var(--voci-gray-text)]">{sphere.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="SERVICES"
            subtitleClass="text-[var(--voci-blue)]"
            title="Transformative Programs & Initiatives"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Leadership Development",
                desc: "Multi-day leadership academies focusing on principled leadership and vision setting",
                icon: Heart,
              },
              {
                title: "Communication Mastery",
                desc: "Public speaking, storytelling, and pitch design training for impactful communication",
                icon: Sparkles,
              },
              {
                title: "Personal Branding",
                desc: "Authentic brand development and strategic positioning in your sphere of influence",
                icon: Globe,
              },
              {
                title: "Mentorship & Coaching",
                desc: "One-on-one and group mentorship connecting you with experienced leaders",
                icon: Users,
              },
              {
                title: "Advocacy & Policy",
                desc: "Equipping young voices for meaningful participation in decision-making",
                icon: Target,
              },
              {
                title: "Community Impact",
                desc: "Support for sustainable livelihood and empowerment initiatives",
                icon: Zap,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="animate-fade-in-up card-hover group"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  <div className="rounded-xl bg-gradient-to-br from-white to-gray-50 p-6 border border-gray-200 h-full">
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[var(--voci-blue)]/10 mb-4 group-hover:bg-[var(--voci-gold)]/20 transition-colors">
                      <Icon className="w-6 h-6 text-[var(--voci-blue)] group-hover:text-[var(--voci-gold)]" />
                    </div>
                    <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[var(--voci-gray-text)]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${BRAND.heroImage})` }}
        >
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center py-12">
          <div className="animate-fade-in-down">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Voice?
            </h2>
            <p className="text-lg text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of emerging leaders, entrepreneurs, and advocates building a movement for meaningful change across Kenya and beyond.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/apply">
                <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
                  Apply Now <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="btn-pill border-white text-white hover:bg-white hover:text-[var(--voci-dark-blue)] px-8">
                  Get In Touch
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

