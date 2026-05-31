import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SITE } from "@/lib/constants";
import Link from "next/link";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" subtitle="Standards for participation in VOCI programmes." />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeader subtitle="TERMS" title="Programme agreement" className="text-left mb-8" />
          <div className="space-y-6 text-sm leading-relaxed text-[var(--voci-gray-text)]">
            <p>
              By using {SITE.site} and VOCI programmes, you agree to uphold our core values, attendance
              standards, and code of conduct as defined in the VOCI Policy Framework.
            </p>
            <p>
              Membership may be reviewed for conduct inconsistent with programme standards or participation
              below required thresholds.
            </p>
            <p>
              Programme content, assessments, and cohort materials are for enrolled participants unless
              explicitly marked as public resources.
            </p>
            <p>
              Read our <Link href="/privacy" className="text-[var(--voci-blue)] hover:underline">Privacy Policy</Link>{" "}
              for how we handle your information.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
