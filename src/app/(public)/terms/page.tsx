import { PageHero } from "@/components/marketing/page-hero";
import { SITE } from "@/lib/constants";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms of Service" />
      <div className="mx-auto max-w-3xl px-4 py-12 text-sm text-[var(--voci-gray-text)]">
        <p>By using {SITE.site} and VOCI programmes, you agree to uphold our core values, attendance standards, and code of conduct as defined in the VOCI Policy Framework.</p>
        <p className="mt-4">Membership may be reviewed for conduct or participation below programme thresholds.</p>
      </div>
    </>
  );
}
