import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Panel, StatPanel } from "@/components/ui/panel";
import { Button } from "@/components/ui/button";
import { getImpactMetrics, getAnnouncements } from "@/lib/data/portal";
import { EmptyState } from "@/components/ui/empty-state";

export default async function AdminOverview() {
  const [metrics, announcements] = await Promise.all([getImpactMetrics(), getAnnouncements()]);

  return (
    <div>
      <PageHeader
        title="Admin overview"
        description="Cohort management for operations, assessments, and community momentum."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatPanel label="Applications" value={metrics.pendingApplications} hint="Awaiting review" />
        <StatPanel label="Sessions" value={metrics.sessions} hint="Scheduled" accent="blue" />
        <StatPanel label="Members" value={metrics.members} hint="Active in cohort" />
        <StatPanel label="Messages" value={metrics.contactMessages + metrics.partnerInquiries} hint="Contact + partner" accent="blue" />
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
        <Panel className="p-8">
          <h2 className="text-2xl font-semibold text-[var(--voci-dark-blue)]">Operational pulse</h2>
          <p className="mt-3 text-sm text-[var(--voci-muted)]">
            Average attendance {metrics.avgAttendance}% ({metrics.attendanceTier.replace("_", " ")}).
          </p>
          <div className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between rounded-2xl bg-[var(--voci-blue)]/5 p-4">
              <span>Hub posts</span>
              <span className="font-semibold">{metrics.hubPosts}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-[var(--voci-gold)]/10 p-4">
              <span>Voice assessments</span>
              <span className="font-semibold">{metrics.voiceAssessments}</span>
            </div>
          </div>
        </Panel>

        <Panel>
          <p className="text-sm uppercase tracking-[0.2em] text-[var(--voci-gold)]">Announcements</p>
          <div className="mt-4 space-y-3">
            {announcements.length === 0 ? (
              <EmptyState
                title="No announcements"
                description="Publish updates from the Announcements page."
                actionLabel="Create announcement"
                actionHref="/admin/announcements"
              />
            ) : (
              announcements.slice(0, 3).map((item: { id: string; title: string; body: string }) => (
                <div key={item.id} className="rounded-xl border border-[var(--voci-border)] p-4">
                  <p className="font-semibold text-[var(--voci-dark-blue)]">{item.title}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-[var(--voci-muted)]">{item.body}</p>
                </div>
              ))
            )}
          </div>
        </Panel>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/applications">
          <Button>Review applications</Button>
        </Link>
        <Link href="/admin/impact">
          <Button variant="outline">Export impact report</Button>
        </Link>
        <Link href="/admin/sessions">
          <Button variant="outline">Manage sessions</Button>
        </Link>
      </div>
    </div>
  );
}
