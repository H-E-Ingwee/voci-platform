import { demoStore } from "@/lib/demo-store";
import { SITE } from "@/lib/constants";

export default function ImpactPrintPage() {
  return (
    <div className="bg-white text-[var(--voci-navy)] print:p-8">
      <style>{`@media print { nav, header { display: none !important; } }`}</style>
      <h1 className="font-display text-2xl font-bold">{SITE.fullName} — Impact Report</h1>
      <p className="text-sm opacity-70">Generated {new Date().toLocaleDateString("en-KE")}</p>
      <table className="mt-8 w-full text-sm border-collapse">
        <tbody>
          <tr className="border-b"><td className="py-2">Cohort</td><td>{demoStore.cohort.name}</td></tr>
          <tr className="border-b"><td className="py-2">Sessions</td><td>{demoStore.sessions.length}</td></tr>
          <tr className="border-b"><td className="py-2">Applications</td><td>{demoStore.applications.length}</td></tr>
          <tr className="border-b"><td className="py-2">Submissions</td><td>{demoStore.submissions.length}</td></tr>
          <tr className="border-b"><td className="py-2">Hub posts</td><td>{demoStore.hubPosts.length}</td></tr>
          <tr className="border-b"><td className="py-2">Voice assessments</td><td>{demoStore.voiceAssessments.length}</td></tr>
        </tbody>
      </table>
      <p className="mt-8 text-xs italic">{SITE.motto}</p>
    </div>
  );
}
