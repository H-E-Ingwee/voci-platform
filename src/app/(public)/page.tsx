import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HomeHero } from "@/components/marketing/home-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { StatCounter } from "@/components/marketing/stat-counter";
import { VideoFeature } from "@/components/marketing/video-feature";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import { HomeTestimonials } from "@/components/marketing/home-testimonials";
import { GalleryTeaser } from "@/components/marketing/gallery-teaser";
import { DarkCtaBand } from "@/components/marketing/sections/dark-cta-band";
import { BRAND, COHORT_COPY, SOCIAL_LINKS } from "@/lib/content/brand";
import { COHORT_REPORT } from "@/lib/content/cohort-report";
import { CURRICULUM_PILLARS } from "@/lib/content/programs-detail";
import { PUBLIC_IMPACT_COUNTERS } from "@/lib/content/public-impact";
import { SITE } from "@/lib/constants";
import { publicPageMetadata } from "@/lib/seo/metadata";
import { Target, Zap, ArrowRight } from "lucide-react";

export const metadata = publicPageMetadata(
  SITE.fullName,
  `${SITE.tagline} Apply for ${COHORT_COPY.activeRecruitment} at Murang'a University — communication, branding, and principled leadership.`
);

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.fullName,
  alternateName: SITE.name,
  url: `https://${SITE.site}`,
  logo: `https://${SITE.site}${BRAND.logo}`,
  description: SITE.tagline,
  email: SITE.email,
  sameAs: [SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.youtube],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      {/* Hero Section */}
      <HomeHero />

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="START HERE"
            subtitleClass="text-[var(--voci-red)]"
            title="Choose the path that fits you best"
            description="Whether you are stepping into leadership or building a partnership, the next step is clearer when you know where to begin."
            className="mb-10"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="group rounded-3xl border-[var(--voci-blue)]/15 bg-gradient-to-br from-[var(--voci-blue)]/8 to-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--voci-blue)]">For young leaders</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--voci-dark-blue)]">Build your voice and confidence</h3>
              <p className="mt-3 text-[var(--voci-gray-text)]">Discover the three pillars, apply your learning, and begin a practical leadership journey designed for real growth.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/apply"><Button size="lg" className="btn-pill bg-[var(--voci-red)] text-white">Apply now</Button></Link>
                <Link href="/programs"><Button variant="outline" size="lg" className="btn-pill">Explore programs</Button></Link>
              </div>
            </Card>

            <Card className="group rounded-3xl border-[var(--voci-gold)]/20 bg-gradient-to-br from-[var(--voci-gold)]/10 to-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--voci-gold)]">For partners & educators</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--voci-dark-blue)]">Bring VOCI to your community</h3>
              <p className="mt-3 text-[var(--voci-gray-text)]">Connect with us to design workshops, leadership programmes, and impact experiences that help young people lead with purpose.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact"><Button size="lg" className="btn-pill bg-[var(--voci-blue)] text-white">Contact us</Button></Link>
                <Link href="/partner"><Button variant="outline" size="lg" className="btn-pill">Partner with VOCI</Button></Link>
              </div>
            </Card>

            <Card className="group rounded-3xl border-[var(--voci-dark-blue)]/10 bg-[var(--voci-light-blue)]/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--voci-dark-blue)]">Already part of VOCI?</p>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--voci-dark-blue)]">Return to your learning hub</h3>
              <p className="mt-3 text-[var(--voci-gray-text)]">Use the portal to continue your sessions, access resources, and stay connected to your cohort and mentor journey.</p>
              <div className="mt-6">
                <Link href="/login"><Button size="lg" className="btn-pill w-full bg-[var(--voci-dark-blue)] text-white">Open the portal</Button></Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--voci-light-blue)]">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] items-start">
            <div className="space-y-6">
              <p className="section-subtitle text-[var(--voci-red)]">THE OPPORTUNITY</p>
              <h2 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">
                Young leaders have the ideas. They need the voice, platform, and confidence to move them forward.
              </h2>
              <p className="text-lg text-[var(--voci-gray-text)] leading-relaxed">
                Many students know what change should look like, but they lack the practical communication and leadership experience to be heard consistently. VOCI bridges that gap with cohort-based training, real-world projects, and values-led mentorship.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: "Challenge",
                  description: "Unclear direction, limited confidence, and fragmented influence.",
                },
                {
                  title: "VOCI Solution",
                  description: "Structured skill-building, brand clarity, and principled leadership practice.",
                },
                {
                  title: "Outcome",
                  description: "Leaders who speak boldly, serve deeply, and create measurable change.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-[var(--voci-blue)]/10 bg-white p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.18em] text-[var(--voci-gold)] font-semibold mb-3">
                    {item.title}
                  </p>
                  <p className="text-[var(--voci-gray-text)]">{item.description}</p>
                </div>
              ))}
            </div>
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

      {/* Proof & Movement Section */}
      <section className="py-20 bg-[var(--voci-light-blue)]">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr] items-start">
            <div className="space-y-6">
              <p className="section-subtitle text-[var(--voci-blue)]">IMPACT</p>
              <h2 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">
                Real outcomes built from a clear learning journey and measurable growth.
              </h2>
              <p className="text-lg text-[var(--voci-gray-text)] leading-relaxed">
                VOCI blends practical cohort experience with values-led mentorship, community engagement, and consistent skills practice to turn ambition into action.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                {PUBLIC_IMPACT_COUNTERS.map((stat) => (
                  <StatCounter key={stat.label} end={stat.end} label={stat.label} />
                ))}
              </div>
            </div>

            <VideoFeature
              title="See student transformation in a short story"
              description="A story of how VOCI members discover their voice, lead with purpose, and turn confidence into community impact."
              posterSrc={BRAND.aboutImageFallback}
              ctaText="Read cohort stories"
              ctaHref="/impact"
            />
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

      {/* Curriculum preview */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)] to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="PROGRAMS"
            subtitleClass="text-[var(--voci-blue)]"
            title="Three curriculum pillars"
            description="Communication, personal branding, and principled leadership — explore the full journey."
            className="mb-12"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {CURRICULUM_PILLARS.map((pillar, idx) => (
              <Card
                key={pillar.id}
                animate
                className="rounded-3xl border-[var(--voci-border)]/80 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--voci-blue)]/35 hover:shadow-lg"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--voci-gold)]">
                  Pillar {idx + 1}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--voci-dark-blue)]">{pillar.title}</h3>
                <p className="mt-2 text-sm text-[var(--voci-gray-text)]">{pillar.summary}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--voci-red)] font-semibold">Why it matters</p>
                <p className="mt-1 text-sm text-[var(--voci-gray-text)]">Build practical influence, stronger presence, and leadership confidence in real environments.</p>
              </Card>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/programs">
              <Button size="lg" className="btn-pill gap-2 bg-[var(--voci-blue)] text-white">
                View all programs
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="btn-pill">
                Our values & spheres
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Session Gallery Teaser */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="COHORT 1"
            subtitleClass="text-[var(--voci-red)]"
            title="Session Gallery"
            className="mb-8"
          />
          <GalleryTeaser />
        </div>
      </section>

      {/* Partners Marquee */}
      <PartnersMarquee title="PARTNERSHIPS" />

      <HomeTestimonials />

      <DarkCtaBand
        title="Ready to Transform Your Voice?"
        description={`Join ${COHORT_COPY.trainedStat} emerging leaders building principled influence across Kenya — applications open for ${COHORT_COPY.activeRecruitment}.`}
        backgroundImage={BRAND.heroImageFallback}
        primaryLabel={`Apply — ${COHORT_COPY.activeRecruitment}`}
      />
    </>
  );
}

