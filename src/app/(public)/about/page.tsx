import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { INITIATIVES } from "@/lib/content/programs-detail";
import { SITE } from "@/lib/constants";
import { SPHERES } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import {
  Network,
  Lightbulb,
  Users,
  Globe,
  Heart,
  Target,
  Sparkles,
  BookOpen,
  Zap,
  CheckCircle,
  ArrowRight,
  Award,
} from "lucide-react";

export const metadata = { title: "About Us" };

const values = [
  {
    name: "Integrity",
    desc: "Honest, authentic action and speech in all we do",
    icon: CheckCircle,
  },
  {
    name: "Excellence",
    desc: "Highest standards in communication and leadership",
    icon: Award,
  },
  {
    name: "Empowerment",
    desc: "Unlocking individual potential for personal and societal growth",
    icon: Zap,
  },
  {
    name: "Impact",
    desc: "Prioritizing measurable positive change",
    icon: Target,
  },
  {
    name: "Collaboration",
    desc: "Building supportive, influential networks",
    icon: Network,
  },
  {
    name: "Creativity",
    desc: "Enabling innovative and creative communication",
    icon: Sparkles,
  },
];

const whyParnerships = [
  {
    title: "Financial Sustainability",
    desc: "Diversify resources and reduce over-reliance on core team",
    icon: Target,
  },
  {
    title: "Institutional Credibility",
    desc: "Build trust through associations with established organizations",
    icon: Heart,
  },
  {
    title: "Ecosystem Growth",
    desc: "Scale impact through collaborative networks across sectors",
    icon: Network,
  },
  {
    title: "Geographic Expansion",
    desc: "Reach new regions through embedded local partnerships",
    icon: Globe,
  },
];

const engagementAreas = [
  {
    title: "Training & Capacity Building",
    items: [
      "Leadership development programs",
      "Communication and public speaking",
      "Strategic thinking and problem-solving",
      "Entrepreneurship and business development",
      "Digital literacy and innovation",
    ],
    color: "border-[var(--voci-blue)]",
    bgColor: "bg-blue-50",
  },
  {
    title: "Mentorship & Coaching",
    items: [
      "Young leader mentorship",
      "Women empowerment circles",
      "Career guidance clinics",
      "Peer mentorship networks",
      "Leadership coaching for officials",
    ],
    color: "border-[var(--voci-red)]",
    bgColor: "bg-red-50",
  },
  {
    title: "Advocacy & Policy",
    items: [
      "Strategic advocacy campaigns",
      "Community mobilization",
      "Public participation training",
      "Coalition and network building",
      "Rights-based awareness",
    ],
    color: "border-[var(--voci-gold)]",
    bgColor: "bg-yellow-50",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="The Voice of Change Initiative"
        subtitle="A values-driven, global movement for transformative communication and principled leadership"
      />

      {/* Narrative Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[var(--voci-light-blue)]/30">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-12">
            <p className="text-center text-xl text-[var(--voci-gray-text)] mb-8 leading-relaxed font-semibold">
              Founded in 2025 at Murang&apos;a University of Technology, {SITE.fullName} emerged from a bold vision to create a transformative platform that empowers people to master communication, authentic personal branding, and principled leadership.
            </p>

            <div className="prose prose-lg max-w-none text-[var(--voci-gray-text)] space-y-6">
              <div className="bg-white rounded-2xl p-8 border-l-4 border-[var(--voci-gold)] shadow-lg">
                <p className="text-center italic text-lg mb-4 text-[var(--voci-dark-blue)] font-medium">
                  "In the beginning was the Word, and the Word was with God, and the Word was God... In him was life and this life became the light of men. The light shines in the darkness, and the darkness has not overcome it."
                </p>
                <p className="text-center text-sm text-[var(--voci-gold)] font-bold">— John 1:1, 5</p>
              </div>

              <p className="text-center leading-relaxed">
                Inspired by timeless truths about the power of words to create, enlighten, and lead, VOCI believes that communication is not just a skill—it&apos;s a strategic asset for transformation. We are positioned to bring transformation in spheres of influence through the power of the spoken word.
              </p>

              <p className="leading-relaxed">
                The journey began when founder <strong>Brian Ingwee</strong> carried a burden to help people grow in their oratory skills. After multiple attempts to formalize this vision, he connected with <strong>Hopewin Adams</strong>, and together they reignited the fire. VOCI was officially born on <strong>March 12, 2025</strong>, with a clear mission: to raise and build a network of transformative leaders across all major spheres of life.
              </p>

              <p className="leading-relaxed">
                Today, we equip students, emerging leaders, and communities to speak with purpose, integrity, and vision—creating a network of change-makers positioned to transform lives, communities, and nations across eight spheres of influence: government, economics, science & technology, church, family, education, communication & media, and arts & entertainment.
              </p>
            </div>
          </div>

          {/* Problem Statement Section */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="animate-slide-in-left">
              <h3 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-6">The Challenge We Address</h3>
              <ul className="space-y-4">
                {[
                  "Youth face high unemployment and limited access to structured mentorship",
                  "Many talented individuals lack platforms to refine communication abilities",
                  "Leadership gaps exist in local contexts and spheres of influence",
                  "Weak civic participation and low institutional trust persist",
                  "Limited intergenerational engagement and knowledge transfer",
                ].map((challenge, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="p-2 rounded-lg bg-[var(--voci-red)]/10 flex-shrink-0 mt-0.5">
                      <Zap className="w-5 h-5 text-[var(--voci-red)]" />
                    </div>
                    <span className="text-[var(--voci-gray-text)]">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-6">Our Response</h3>
              <div className="space-y-4">
                {[
                  { title: "Transformative Programs", desc: "Workshops, speaking competitions, and hands-on training" },
                  { title: "Mentorship Networks", desc: "One-on-one and group mentorship with experienced leaders" },
                  { title: "Community Engagement", desc: "Partnerships with institutions and professional networks" },
                  { title: "Digital Platform", desc: "Online hub for learning, connection, and community" },
                  { title: "Principled Leadership", desc: "Values-driven development across all spheres" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-4 border border-[var(--voci-blue)]/20 hover:border-[var(--voci-blue)]/50 transition-colors">
                    <h4 className="font-bold text-[var(--voci-dark-blue)] mb-1">{item.title}</h4>
                    <p className="text-sm text-[var(--voci-gray-text)]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-gradient-to-r from-[var(--voci-light-blue)] to-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="animate-slide-in-left">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-[var(--voci-blue)]/10">
                  <Lightbulb className="w-6 h-6 text-[var(--voci-blue)]" />
                </div>
                <h3 className="font-display text-3xl font-bold text-[var(--voci-blue)]">Vision</h3>
              </div>
              <p className="text-[var(--voci-gray-text)] leading-relaxed text-lg">
                To empower individuals, especially leaders, to identify their full potential and sphere of influence and equip them with exceptional communication skills, authentic personal branding, and principled leadership capabilities so they can create meaningful impact across all spheres of life.
              </p>
            </div>

            <div className="animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 rounded-lg bg-[var(--voci-red)]/10">
                  <Heart className="w-6 h-6 text-[var(--voci-red)]" />
                </div>
                <h3 className="font-display text-3xl font-bold text-[var(--voci-red)]">Mission</h3>
              </div>
              <p className="text-[var(--voci-gray-text)] leading-relaxed text-lg">
                Empower students, emerging leaders, and society with the skills, values, and confidence to communicate effectively, build authentic personal brands, and lead with excellence, primarily through transformative programs, mentorship, and meaningful community engagement that produces a network of change-makers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="FOUNDATION"
            subtitleClass="text-[var(--voci-blue)]"
            title="Six Core Values That Guide Us"
            description="These principles are embedded in everything we do and who we are as a movement"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              const colors = ['bg-blue-50', 'bg-red-50', 'bg-yellow-50', 'bg-purple-50', 'bg-green-50', 'bg-orange-50'];
              const borderColors = ['border-[var(--voci-blue)]', 'border-[var(--voci-red)]', 'border-[var(--voci-gold)]', 'border-purple-400', 'border-green-400', 'border-orange-400'];
              
              return (
                <div
                  key={v.name}
                  className="animate-fade-in-up card-hover group"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  <div className={`rounded-2xl border-2 ${borderColors[idx]} ${colors[idx]} p-8 h-full hover:shadow-xl hover:scale-105 transition-all duration-300`}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-lg bg-white/80 border border-current">
                        <Icon className="w-6 h-6 text-current flex-shrink-0" />
                      </div>
                      <h4 className="font-display font-bold text-xl text-[var(--voci-dark-blue)]">
                        {v.name}
                      </h4>
                    </div>
                    <p className="text-[var(--voci-gray-text)] leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Spheres of Influence */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)]/50 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="REACH"
            subtitleClass="text-[var(--voci-red)]"
            title="Eight Spheres of Influence"
            className="mb-16"
          />

          <div className="flex flex-wrap justify-center gap-3">
            {SPHERES.map((s, idx) => (
              <div
                key={s}
                className="animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-[var(--voci-dark-blue)] text-[var(--voci-dark-blue)] font-semibold text-sm hover:bg-[var(--voci-dark-blue)] hover:text-white transition-all cursor-default">
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="INITIATIVES"
            subtitleClass="text-[var(--voci-blue)]"
            title="Key Initiatives & Focus Areas"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 gap-8">
            <div className="animate-slide-in-left">
              <div className="space-y-3">
                {INITIATIVES.slice(0, 6).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 items-start p-3 rounded-lg hover:bg-[var(--voci-light-blue)]/30 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 text-[var(--voci-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--voci-gray-text)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
              <div className="space-y-3">
                {INITIATIVES.slice(6).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex gap-3 items-start p-3 rounded-lg hover:bg-[var(--voci-light-blue)]/30 transition-colors"
                  >
                    <CheckCircle className="w-5 h-5 text-[var(--voci-gold)] flex-shrink-0 mt-0.5" />
                    <span className="text-[var(--voci-gray-text)]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Partnerships Section */}
      <section className="py-20 bg-gradient-to-r from-white via-[var(--voci-light-blue)]/20 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="GROWTH"
            subtitleClass="text-[var(--voci-red)]"
            title="Strategic Partnerships for Sustainable Impact"
            className="mb-12"
          />

          <p className="text-center text-lg text-[var(--voci-gray-text)] max-w-3xl mx-auto mb-12">
            VOCI's vision of becoming a national movement requires intentional partnerships with communities, institutions, and professionals. Through collaboration, we create shared ownership, diversify resources, and amplify impact across Kenya and beyond.
          </p>

          {/* Why Partnerships */}
          <div className="mb-16">
            <h3 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-8 text-center">
              Why Partnerships Matter
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyParnerships.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="animate-fade-in-up card-hover"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="rounded-xl bg-white border border-gray-200 p-6 text-center h-full">
                      <Icon className="w-8 h-8 text-[var(--voci-blue)] mx-auto mb-3" />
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

          {/* Engagement Areas */}
          <h3 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-8 text-center">
            How We Engage Partners
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {engagementAreas.map((area, idx) => (
              <div
                key={area.title}
                className={`animate-fade-in-up card-hover rounded-xl border-2 ${area.color} ${area.bgColor} p-6`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-4">
                  {area.title}
                </h4>
                <ul className="space-y-2">
                  {area.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex gap-2 items-start text-sm text-[var(--voci-gray-text)]">
                      <span className="text-[var(--voci-gold)] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Vision */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4">
          <SectionHeader
            subtitle="VISION"
            subtitleClass="text-[var(--voci-blue)]"
            title="VOCI as a Youth Leadership Ecosystem"
            className="mb-12"
          />

          <div className="grid md:grid-cols-2 gap-10">
            <div className="animate-slide-in-left">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-[var(--voci-blue)]/10 flex-shrink-0">
                    <ArrowRight className="w-6 h-6 text-[var(--voci-blue)]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-2">
                      Clear Pathways
                    </h4>
                    <p className="text-sm text-[var(--voci-gray-text)]">
                      From participant to volunteer, leader, mentor, and national ambassador
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-[var(--voci-red)]/10 flex-shrink-0">
                    <Users className="w-6 h-6 text-[var(--voci-red)]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-2">
                      Multiple Entry Points
                    </h4>
                    <p className="text-sm text-[var(--voci-gray-text)]">
                      Workshops, competitions, impact projects, and digital engagement
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="p-3 rounded-lg bg-[var(--voci-gold)]/10 flex-shrink-0">
                    <Network className="w-6 h-6 text-[var(--voci-gold)]" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-2">
                      Distributed Leadership
                    </h4>
                    <p className="text-sm text-[var(--voci-gray-text)]">
                      County chapters and professional networks co-leading initiatives
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-br from-[var(--voci-light-blue)]/50 to-white rounded-2xl border-2 border-[var(--voci-blue)]/20 p-8">
                <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-6">
                  Shared Values Drive Everything
                </h4>
                <div className="space-y-3">
                  {["Integrity", "Excellence", "Empowerment", "Impact", "Collaboration", "Creativity"].map((value) => (
                    <div key={value} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-[var(--voci-gold)]"></div>
                      <span className="text-[var(--voci-gray-text)] font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Benefits Section */}
      <section className="py-20 bg-gradient-to-b from-white via-[var(--voci-light-blue)]/10 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="IMPACT"
            subtitleClass="text-[var(--voci-gold)]"
            title="Strategic Benefits of Community Engagement"
            description="How VOCI creates lasting value through intentional partnerships"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: "Institutional Trust",
                desc: "Presence in communities, churches, and campuses builds recognition and credibility",
              },
              {
                icon: Target,
                title: "Financial Sustainability",
                desc: "Diverse partnerships enable shared costs and increased grant eligibility",
              },
              {
                icon: Users,
                title: "Professional Networking",
                desc: "Engagement with young professionals expands relational capital",
              },
              {
                icon: Globe,
                title: "Brand Development",
                desc: "Consistent, values-driven work strengthens VOCI's identity as a movement",
              },
              {
                icon: Zap,
                title: "Talent Pipeline",
                desc: "Participants evolve into volunteers, coordinators, trainers, and leaders",
              },
              {
                icon: BookOpen,
                title: "Evidence-Based Growth",
                desc: "Monitoring generates data guiding strategic decisions and scaling",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="animate-fade-in-up card-hover group"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="rounded-2xl bg-white border-2 border-gray-200 p-6 h-full group-hover:border-[var(--voci-blue)]/50 group-hover:shadow-lg transition-all">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-[var(--voci-blue)]/10 to-[var(--voci-gold)]/10 w-fit mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-[var(--voci-blue)]" />
                    </div>
                    <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mb-3">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[var(--voci-gray-text)] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <PartnersMarquee title="OUR PARTNERS" />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[var(--voci-dark-blue)] to-[#1a3a52]">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-in-down">
              Ready to Join the Movement?
            </h2>
            <p className="text-lg text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
              Whether you&apos;re an emerging leader, seasoned professional, organization, or institution—there&apos;s a place for you in VOCI. Together, we&apos;re building a global network of transformative communicators and principled leaders.
            </p>

            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <Link href="/apply">
                <Button size="lg" className="btn-pill px-8 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white hover:shadow-2xl transition-all duration-300">
                  Get Involved <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/programs">
                <Button variant="outline" size="lg" className="btn-pill px-8 text-white border-white hover:bg-white hover:text-[var(--voci-dark-blue)]">
                  Explore Programs
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="btn-pill px-8 text-white border-white hover:bg-[var(--voci-gold)] hover:text-[var(--voci-dark-blue)]">
                  Contact Us
                </Button>
              </Link>
            </div>

            <p className="text-white/70 text-sm mt-8 italic">
              "Your voice is your power. Use it to inspire, lead, and change the world."
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
