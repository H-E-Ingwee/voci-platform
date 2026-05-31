import { getActiveCohort, getImpactMetrics, getSubmissions } from "@/lib/data/portal";
import { SITE } from "@/lib/constants";

export default async function ImpactPrintPage() {
  const [cohort, metrics, submissions] = await Promise.all([
    getActiveCohort(),
    getImpactMetrics(),
    getSubmissions(),
  ]);

  return (
    <div className="bg-white text-[var(--voci-navy)] print:p-8">
      <style>{`@media print { nav, header { display: none !important; } }`}</style>
      <h1 className="font-display text-2xl font-bold">{SITE.fullName} — Impact Report</h1>
      <p className="text-sm opacity-70">Generated {new Date().toLocaleDateString("en-KE")}</p>
      <table className="mt-8 w-full border-collapse text-sm">
        <tbody>
          <tr className="border-b">
            <td className="py-2">Cohort</td>
            <td>{cohort.name}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Sessions</td>
            <td>{metrics.sessions}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Active members</td>
            <td>{metrics.members}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Applications</td>
            <td>{metrics.applications}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Pending applications</td>
            <td>{metrics.pendingApplications}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Submissions</td>
            <td>{submissions.length}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Hub posts</td>
            <td>{metrics.hubPosts}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Voice assessments</td>
            <td>{metrics.voiceAssessments}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Avg attendance</td>
            <td>{metrics.avgAttendance}% ({metrics.attendanceTier})</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Contact messages</td>
            <td>{metrics.contactMessages}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2">Partner inquiries</td>
            <td>{metrics.partnerInquiries}</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-8 text-xs italic">{SITE.motto}</p>
    </div>
  );
}
