import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SITE } from "@/lib/constants";
import Link from "next/link";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="How we protect your data and trust." />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeader
            subtitle="POLICY"
            title="Your privacy matters"
            className="text-left mb-8"
          />
          <div className="space-y-6 text-sm leading-relaxed text-[var(--voci-gray-text)]">
            <p>
              {SITE.fullName} respects your privacy. Member data, Voice Levels assessments, and application
              information are handled confidentially in line with our Policy Framework and applicable data
              protection principles.
            </p>
            <p>
              We collect only what is needed to run programmes, communicate with members, and improve our
              services. We do not sell personal data to third parties.
            </p>
            <p>
              For access, correction, or deletion requests, contact{" "}
              <a href={`mailto:${SITE.email}`} className="font-semibold text-[var(--voci-blue)]">
                {SITE.email}
              </a>
              .
            </p>
            <p>
              See also our <Link href="/terms" className="text-[var(--voci-blue)] hover:underline">Terms of Service</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
