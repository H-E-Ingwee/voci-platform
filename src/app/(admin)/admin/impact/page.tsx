import Link from "next/link";
import { getImpactMetrics } from "@/lib/data/portal";
import { PageHeader } from "@/components/ui/page-header";
import { StatPanel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";

export default async function AdminImpactPage() {
  const metrics = await getImpactMetrics();

  return (
    <div>
      <PageHeader title="Impact snapshot" description="Export metrics for Progress & Impact reports" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatPanel label="Active members" value={metrics.members} accent="blue" />
        <StatPanel label="Sessions delivered" value={metrics.sessions} />
        <StatPanel label="Avg attendance" value={`${metrics.avgAttendance}%`} hint={metrics.attendanceTier.replace("_", " ")} accent="blue" />
        <StatPanel label="Hub posts" value={metrics.hubPosts} />
        <StatPanel label="Voice assessments" value={metrics.voiceAssessments} accent="blue" />
        <StatPanel label="Applications" value={metrics.applications} hint={`${metrics.pendingApplications} pending`} />
        <StatPanel label="Contact messages" value={metrics.contactMessages} accent="blue" />
        <StatPanel label="Partner inquiries" value={metrics.partnerInquiries} />
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <a href="/api/impact/export?format=csv">
          <Button>Download CSV</Button>
        </a>
        <a href="/api/impact/export?format=json">
          <Button variant="outline">Download JSON</Button>
        </a>
        <Link href="/admin/impact/print">
          <Button variant="outline">Print report view</Button>
        </Link>
      </div>
    </div>
  );
}
