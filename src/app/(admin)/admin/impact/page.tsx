import Link from "next/link";
import { getImpactMetrics } from "@/lib/data/portal";
import { Card } from "@/components/ui/card";

export default async function AdminImpactPage() {
  const metrics = await getImpactMetrics();

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Impact snapshot</h1>
      <p className="mt-2 opacity-80">Export metrics for Progress & Impact reports</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.members}</p>
          <p className="text-sm opacity-80">Active members</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.sessions}</p>
          <p className="text-sm opacity-80">Sessions delivered</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.avgAttendance}%</p>
          <p className="text-sm opacity-80">Avg attendance · {metrics.attendanceTier}</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.hubPosts}</p>
          <p className="text-sm opacity-80">Hub posts</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.voiceAssessments}</p>
          <p className="text-sm opacity-80">Voice assessments</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.applications}</p>
          <p className="text-sm opacity-80">Applications ({metrics.pendingApplications} pending)</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.contactMessages}</p>
          <p className="text-sm opacity-80">Contact messages</p>
        </Card>
        <Card className="border-white/10 bg-white/10 text-white">
          <p className="text-3xl font-bold">{metrics.partnerInquiries}</p>
          <p className="text-sm opacity-80">Partner inquiries</p>
        </Card>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
          href="/api/impact/export?format=csv"
          className="rounded-lg bg-[var(--voci-gold)] px-6 py-3 text-sm font-semibold text-[var(--voci-navy)]"
        >
          Download CSV
        </a>
        <a
          href="/api/impact/export?format=json"
          className="rounded-lg border border-white/30 px-6 py-3 text-sm"
        >
          Download JSON
        </a>
        <Link href="/admin/impact/print" className="rounded-lg border border-white/30 px-6 py-3 text-sm">
          Print report view
        </Link>
      </div>
    </div>
  );
}
