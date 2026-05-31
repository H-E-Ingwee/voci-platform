import Link from "next/link";
import { getImpactMetrics, getImpactTrends, getAtRiskMembers } from "@/lib/data/portal";
import { PageHeader } from "@/components/ui/page-header";
import { StatPanel, Panel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function AdminImpactPage() {
  const [metrics, trends, atRisk] = await Promise.all([
    getImpactMetrics(),
    getImpactTrends(),
    getAtRiskMembers(),
  ]);

  return (
    <div>
      <PageHeader title="Impact snapshot" description="Export metrics, trends, and at-risk member reports" />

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

      <Panel className="mt-10">
        <h2 className="font-semibold text-[var(--voci-dark-blue)]">Session trend</h2>
        {trends.sessionTrend.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--voci-muted)]">No session data yet.</p>
        ) : (
          <div className="mt-4 flex flex-wrap gap-4">
            {trends.sessionTrend.map((point) => (
              <div key={point.label} className="rounded-xl bg-[var(--voci-light-blue)] px-4 py-3 text-center">
                <p className="text-xs font-bold uppercase text-[var(--voci-muted)]">{point.label}</p>
                <p className="font-display text-2xl font-bold text-[var(--voci-blue)]">{point.sessions}</p>
                <p className="text-xs text-[var(--voci-muted)]">sessions</p>
              </div>
            ))}
          </div>
        )}
      </Panel>

      <Panel className="mt-6">
        <h2 className="font-semibold text-[var(--voci-dark-blue)]">Attendance distribution</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          {(["exemplary", "satisfactory", "at_risk", "critical"] as const).map((tier) => (
            <div key={tier} className="rounded-xl border border-[var(--voci-border)] p-4 text-center">
              <p className="font-display text-2xl font-bold">{trends.attendanceBuckets[tier] ?? 0}</p>
              <p className="text-sm capitalize">{tier.replace("_", " ")}</p>
            </div>
          ))}
        </div>
      </Panel>

      <Panel className="mt-6">
        <h2 className="font-semibold text-[var(--voci-dark-blue)]">At-risk members</h2>
        <p className="mt-1 text-sm text-[var(--voci-muted)]">Members below 70% attendance (at risk or critical per RBAC tiers).</p>
        {atRisk.length === 0 ? (
          <p className="mt-4 text-sm text-[var(--voci-muted)]">No at-risk members identified.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {atRisk.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--voci-light-blue)]/50 px-4 py-2 text-sm">
                <Link href={`/admin/members/${m.id}`} className="font-semibold text-[var(--voci-blue)] hover:underline">
                  {m.full_name}
                </Link>
                <div className="flex items-center gap-2">
                  <span>{m.attendanceRate}%</span>
                  <Badge variant={m.tier === "critical" ? "danger" : "gold"}>{m.tier.replace("_", " ")}</Badge>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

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
        <Link href="/admin/impact/attendance">
          <Button variant="outline">Attendance PDF</Button>
        </Link>
      </div>
    </div>
  );
}
