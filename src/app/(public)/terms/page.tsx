import { GalleryPageHero } from "@/components/marketing/gallery-page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SITE } from "@/lib/constants";
import Link from "next/link";
import { publicPageMetadata } from "@/lib/seo/metadata";

export const metadata = publicPageMetadata(
  "Terms of Service",
  "Standards for participation in VOCI programmes, member conduct, and use of cohort materials."
);

const LAST_UPDATED = "May 2026";

export default function TermsPage() {
  return (
    <>
      <GalleryPageHero title="Terms of Service" subtitle="Standards for participation in VOCI programmes." slot={7} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeader subtitle="TERMS" title="Programme agreement" className="text-left mb-4" />
          <p className="mb-8 text-xs text-[var(--voci-muted)]">Last updated: {LAST_UPDATED}</p>
          <div className="space-y-8 text-sm leading-relaxed text-[var(--voci-gray-text)]">
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Acceptance</h3>
              <p className="mt-2">
                By using {SITE.site} and enrolling in {SITE.fullName} programmes, you agree to uphold our
                core values, attendance standards, and code of conduct as defined in the VOCI Policy Framework.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Membership</h3>
              <p className="mt-2">
                Membership may be reviewed for conduct inconsistent with programme standards or participation
                below required thresholds. Selection for cohorts is at the discretion of the Membership Review
                Committee.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Materials</h3>
              <p className="mt-2">
                Programme content, assessments, and cohort materials are for enrolled participants unless
                explicitly marked as public resources. Do not redistribute member-only content without permission.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Conduct</h3>
              <p className="mt-2">
                Members treat peers, facilitators, and partners with respect. Harassment, discrimination, or
                misuse of the portal will result in removal from programmes.
              </p>
            </section>
            <section>
              <h3 className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">Limitation</h3>
              <p className="mt-2">
                VOCI provides leadership development services &ldquo;as offered&rdquo; during each cohort term.
                We are not liable for indirect damages arising from use of the website beyond applicable law.
              </p>
            </section>
            <p>
              Read our{" "}
              <Link href="/privacy" className="text-[var(--voci-blue)] hover:underline">
                Privacy Policy
              </Link>{" "}
              for how we handle your information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
