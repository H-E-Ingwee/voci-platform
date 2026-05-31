import Link from "next/link";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";

export default function AdminOverview() {
  const pending = demoStore.applications.filter((a) => a.status === "pending").length;
  const activeMembers = [...demoStore.profiles.values()].filter((p) => p.role === "member").length;
  const activeSessions = demoStore.sessions.length;
  const attendanceTotal = [...demoStore.attendance.values()].reduce((sum, set) => sum + set.size, 0);

  return (
    <div>
      <div className="rounded-[2rem] bg-[var(--voci-dark-blue)]/5 p-8 shadow-lg">
        <h1 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">Admin overview</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--voci-navy)]/75">
          Cohort management for operations, assessments, and community momentum.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="rounded-3xl bg-white/95 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Applications</p>
          <p className="mt-3 text-4xl font-bold text-[var(--voci-dark-blue)]">{pending}</p>
          <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Awaiting review</p>
        </Card>
        <Card className="rounded-3xl bg-white/95 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-blue)]">Sessions</p>
          <p className="mt-3 text-4xl font-bold text-[var(--voci-dark-blue)]">{activeSessions}</p>
          <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Active roster</p>
        </Card>
        <Card className="rounded-3xl bg-white/95 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Submissions</p>
          <p className="mt-3 text-4xl font-bold text-[var(--voci-dark-blue)]">{demoStore.submissions.length}</p>
          <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Student work on file</p>
        </Card>
        <Card className="rounded-3xl bg-white/95 p-6 shadow-sm">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-blue)]">Partner leads</p>
          <p className="mt-3 text-4xl font-bold text-[var(--voci-dark-blue)]">{demoStore.partnerInquiries.length}</p>
          <p className="mt-2 text-sm text-[var(--voci-navy)]/70">New inquiries</p>
        </Card>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1.3fr_0.9fr]">
        <Card className="rounded-[2rem] bg-white/95 p-8 shadow-sm border border-[var(--voci-blue)]/10">
          <h2 className="text-2xl font-semibold text-[var(--voci-dark-blue)]">Operational pulse</h2>
          <p className="mt-3 text-sm text-[var(--voci-navy)]/75">
            See progress across the cohort and take action on admissions, sessions, and impact reporting.
          </p>
          <div className="mt-6 space-y-4 text-sm text-[var(--voci-navy)]/80">
            <div className="flex items-center justify-between rounded-3xl bg-[var(--voci-blue)]/5 p-4">
              <span>Member engagement</span>
              <span className="font-semibold">{attendanceTotal} check-ins</span>
            </div>
            <div className="flex items-center justify-between rounded-3xl bg-[var(--voci-gold)]/10 p-4">
              <span>Voice assessments</span>
              <span className="font-semibold">{demoStore.voiceAssessments.length}</span>
            </div>
          </div>
        </Card>

        <Card className="rounded-[2rem] bg-[var(--voci-navy)]/5 p-6 shadow-sm border border-[var(--voci-navy)]/10">
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Announcements</p>
          <div className="mt-4 space-y-3">
            {demoStore.announcements.map((item) => (
              <div key={item.id} className="rounded-3xl bg-white/95 p-4 shadow-sm">
                <p className="font-semibold text-[var(--voci-dark-blue)]">{item.title}</p>
                <p className="mt-1 text-sm text-[var(--voci-navy)]/75">{item.body}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/admin/applications" className="rounded-3xl bg-[var(--voci-gold)] px-5 py-3 text-sm font-semibold text-[var(--voci-navy)] shadow-sm">
          Review applications
        </Link>
        <Link href="/admin/impact" className="rounded-3xl border border-[var(--voci-dark-blue)]/10 px-5 py-3 text-sm shadow-sm">
          Export impact report
        </Link>
        <Link href="/admin/sessions" className="rounded-3xl border border-[var(--voci-blue)]/10 px-5 py-3 text-sm shadow-sm">
          Manage sessions
        </Link>
      </div>
    </div>
  );
}
