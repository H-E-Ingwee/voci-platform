import { PageHero } from "@/components/marketing/page-hero";
import { SITE } from "@/lib/constants";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <div className="mx-auto max-w-3xl px-4 py-12 prose prose-sm text-[var(--voci-gray-text)]">
        <p>{SITE.fullName} respects your privacy. Member data, Voice Levels assessments, and application information are handled confidentially per our Policy Framework.</p>
        <p>Contact {SITE.email} for data requests.</p>
      </div>
    </>
  );
}
