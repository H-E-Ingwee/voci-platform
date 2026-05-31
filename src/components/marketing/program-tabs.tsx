"use client";

import { useState } from "react";
import Link from "next/link";
import { CURRICULUM_PILLARS, EXPANSION_PROGRAMS } from "@/lib/content/programs-detail";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, ArrowRight, Megaphone, Award, Crown } from "lucide-react";

const TAB_ORDER = ["communication", "branding", "leadership"] as const;
const TAB_ICONS = {
  communication: Megaphone,
  branding: Award,
  leadership: Crown,
};

export function ProgramTabs() {
  const [activeTab, setActiveTab] = useState<typeof TAB_ORDER[number]>("communication");
  const activePillar = CURRICULUM_PILLARS.find((pillar) => pillar.id === activeTab)!;

  const relatedPrograms = EXPANSION_PROGRAMS.filter((program) =>
    program.modules.some((module) => module.toLowerCase().includes(activeTab)) ||
    program.theme.toLowerCase().includes(activeTab) ||
    program.title.toLowerCase().includes(activeTab)
  );

  return (
    <div className="rounded-[2rem] border border-[var(--voci-dark-blue)]/10 bg-gradient-to-br from-white to-[var(--voci-light-blue)] p-6 shadow-xl">
      <div role="tablist" className="flex flex-wrap gap-3 justify-center">
        {TAB_ORDER.map((tab) => {
          const pillar = CURRICULUM_PILLARS.find((item) => item.id === tab)!;
          const Icon = TAB_ICONS[tab]!;
          return (
            <button
              key={tab}
              id={`tab-${tab}-button`}
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls={`tab-${tab}`}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? "bg-[var(--voci-dark-blue)] text-white shadow-lg"
                  : "bg-white text-[var(--voci-dark-blue)] border border-[var(--voci-dark-blue)]/10 hover:bg-[var(--voci-blue)]/10"
              }`}
            >
              <Icon className="w-4 h-4" />
              {pillar.title}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <Card id={`tab-${activeTab}`} role="tabpanel" aria-labelledby={`tab-${activeTab}-button`} className="border-[var(--voci-dark-blue)]/10 bg-white p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--voci-blue)]/10 px-4 py-2 text-sm font-semibold text-[var(--voci-blue)]">
              <CheckCircle className="w-4 h-4" />
              Active Focus
            </span>
            <h3 className="font-display text-3xl font-bold text-[var(--voci-dark-blue)] mt-4">
              {activePillar.title}
            </h3>
            <p className="mt-4 text-[var(--voci-gray-text)] leading-relaxed text-lg">
              {activePillar.summary}
            </p>

            <div className="mt-6 space-y-3">
              {activePillar.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="mt-1 w-5 h-5 text-[var(--voci-gold)]" />
                  <p className="text-[var(--voci-gray-text)]">{feature}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border-[var(--voci-dark-blue)]/10 bg-white p-8">
            <h4 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)]">Why it works</h4>
            <ul className="mt-5 space-y-4 text-[var(--voci-gray-text)]">
              <li className="flex gap-3">
                <span className="mt-1 text-[var(--voci-red)]">•</span>
                <span>Practical skill-building in every session.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-[var(--voci-red)]">•</span>
                <span>Peer-led learning in local hubs and cohorts.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-[var(--voci-red)]">•</span>
                <span>Long-term transformation through mentorship and practice.</span>
              </li>
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <div className="rounded-[1.75rem] bg-[var(--voci-dark-blue)]/5 p-8">
            <h4 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-4">Programs aligned to this pillar</h4>
            <div className="space-y-4">
              {relatedPrograms.length ? (
                relatedPrograms.map((program) => (
                  <div key={program.slug} className="rounded-3xl bg-white p-5 shadow-sm border border-[var(--voci-dark-blue)]/10">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--voci-gold)]">{program.title}</p>
                    <p className="text-[var(--voci-gray-text)] mt-2 text-sm">{program.theme}</p>
                    <div className="mt-4 text-sm text-[var(--voci-gray-text)]">
                      <strong className="text-[var(--voci-dark-blue)]">Delivery:</strong> {program.delivery}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-[var(--voci-gray-text)]">These programs connect directly to the skills you are building.</p>
              )}
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-white border border-[var(--voci-gold)]/20 p-8 shadow-sm">
            <h4 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mb-4">Take the next step</h4>
            <p className="text-[var(--voci-gray-text)] leading-relaxed mb-6">
              Apply for a cohort or request a program partnership now. We will help match you with the learning path that fits your context.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/apply">
                <Button size="lg" className="btn-pill px-6 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] hover:bg-white">
                  Apply now
                </Button>
              </Link>
              <Link href="/partner">
                <Button variant="outline" size="lg" className="btn-pill px-6 border-[var(--voci-blue)] text-[var(--voci-blue)] hover:bg-[var(--voci-blue)]/10">
                  Partner with us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
