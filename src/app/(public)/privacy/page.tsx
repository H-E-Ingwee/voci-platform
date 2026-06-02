import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SITE } from "@/lib/constants";
import Link from "next/link";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Privacy Policy",
  "How VOCI collects, uses, and protects member and applicant data at Murang'a University and beyond."
);

const LAST_UPDATED = "May 2026";

export default function PrivacyPage() {
  return (
    <>
      <GalleryPageHero title="Privacy Policy" subtitle="How we protect your data and trust." slot={6} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeader subtitle="POLICY" title="Your privacy matters" className="text-left mb-4" />
          <p className="mb-8 text-xs text-[var(--voci-muted)]">Last updated: {LAST_UPDATED}</p>
          <div className="prose-voci space-y-8 text-sm leading-relaxed text-[var(--voci-gray-text)]">
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Overview</h3>
              <p className="mt-2">
                {SITE.fullName} respects your privacy. Member data, Voice Levels assessments, applications,
                and portal activity are handled confidentially in line with our Policy Framework and
                applicable data protection principles in Kenya.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">What we collect</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li>Application and contact form details (name, email, phone, programme interests)</li>
                <li>Member profile, attendance, assignments, and hub participation in the portal</li>
                <li>Newsletter and partner inquiry messages</li>
                <li>Technical logs required to operate the website securely</li>
              </ul>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">How we use data</h3>
              <p className="mt-2">
                We use information only to run programmes, communicate with members, review applications,
                improve services, and meet legal obligations. We do not sell personal data to third parties.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Retention & security</h3>
              <p className="mt-2">
                Data is stored on secured infrastructure (Supabase) with role-based access. We retain records
                for the duration of membership and as required for reporting, unless you request deletion
                where applicable law allows.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Your rights</h3>
              <p className="mt-2">
                For access, correction, or deletion requests, contact{" "}
                <a href={`mailto:${SITE.email}`} className="font-semibold text-[var(--voci-blue)]">
                  {SITE.email}
                </a>
                . We respond within a reasonable timeframe.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Cookies</h3>
              <p className="mt-2">
                The site uses essential session cookies for authentication in the member portal. Analytics
                cookies, if added later, will be disclosed here.
              </p>
            </section>
            <p>
              See also our{" "}
              <Link href="/terms" className="text-[var(--voci-blue)] hover:underline">
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
