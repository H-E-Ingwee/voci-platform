import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/utils";
import { VOICE_LEVEL_NAMES, attendanceTier } from "@/lib/types";
import {
  getActiveCohort,
  getSessions,
  getAssignments,
  getSubmissions,
  getAnnouncements,
  getVoiceAssessments,
  getAttendanceMap,
} from "@/lib/data/portal";
import { Calendar, ClipboardList, MessageSquare, CheckCircle } from "lucide-react";
import { PortalOnboardingChecklist } from "@/components/portal/portal-onboarding-checklist";

const quickActionClass =
  "inline-flex w-full items-center justify-start gap-2 rounded-lg border-2 border-[var(--voci-blue)] px-5 py-2.5 text-sm font-semibold text-[var(--voci-blue)] transition-colors hover:bg-[var(--voci-blue)] hover:text-white";

export default async function PortalDashboard() {
  const profile = await getCurrentProfile();
  const [cohort, sessions, assignments, submissions, announcements, assessments, attendanceMap] =
    await Promise.all([
      getActiveCohort(),
      getSessions(),
      getAssignments(),
      getSubmissions(profile!.id),
      getAnnouncements(),
      getVoiceAssessments(profile!.id),
      getAttendanceMap(profile!.id),
    ]);

  const upcoming = sessions
    .filter((s) => new Date(s.starts_at) >= new Date())
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())[0];

  const myAssessment = assessments[0];
  const attended = sessions.filter((s) => attendanceMap[s.id]).length;
  const sessionRate = sessions.length ? Math.round((attended / sessions.length) * 100) : 0;
  const tier = attendanceTier(sessionRate);
  const pendingAssignments = assignments.filter((a) => {
    const sub = submissions.find((s) => s.assignment_id === a.id);
    return !sub || sub.status === "draft";
  }).length;

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${profile?.full_name.split(" ")[0]}`}
        description={`${cohort.name} — your engagement hub`}
      />

      <PortalOnboardingChecklist
        profile={profile!}
        hasUpcomingSession={Boolean(upcoming)}
        pendingAssignments={pendingAssignments}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex flex-wrap items-center gap-4">
            <ProgressRing value={sessionRate} label="Attendance" sublabel={`${attended}/${sessions.length} sessions`} />
            <div className="flex-1 space-y-3">
              <Badge variant={tier === "exemplary" ? "success" : tier === "satisfactory" ? "gold" : "danger"}>
                Attendance: {tier.replace("_", " ")}
              </Badge>
              {upcoming ? (
                <div className="rounded-xl bg-[var(--voci-light-blue)] p-4">
                  <p className="text-xs font-bold uppercase text-[var(--voci-blue)]">Next session</p>
                  <p className="mt-1 font-semibold">{upcoming.title}</p>
                  <p className="text-sm text-[var(--voci-muted)]">{formatDateTime(upcoming.starts_at)}</p>
                </div>
              ) : sessions.length === 0 ? (
                <p className="text-sm text-[var(--voci-muted)]">No sessions scheduled yet.</p>
              ) : null}
              <p className="text-sm text-[var(--voci-muted)]">
                <strong>{pendingAssignments}</strong> pending assignment{pendingAssignments !== 1 ? "s" : ""}
              </p>
            </div>
            {myAssessment && (
              <ProgressRing
                value={myAssessment.total_score}
                max={40}
                label={`Level ${myAssessment.voice_level}`}
                sublabel={VOICE_LEVEL_NAMES[myAssessment.voice_level]}
              />
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase text-[var(--voci-gold)]">Quick actions</p>
          <div className="mt-4 space-y-2">
            <Link href="/portal/sessions" className={quickActionClass}>
              <CheckCircle size={16} /> Check in
            </Link>
            <Link href="/portal/assignments" className={quickActionClass}>
              <ClipboardList size={16} /> Submit assignment
            </Link>
            <Link href="/portal/hubs" className={quickActionClass}>
              <MessageSquare size={16} /> Post to hub
            </Link>
            <Link href="/portal/directory" className={quickActionClass}>
              <Calendar size={16} /> Meet your cohort
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">Announcements</h2>
          <Link href="/portal/notifications" className="text-sm font-semibold text-[var(--voci-blue)]">View all</Link>
        </div>
        {announcements.length === 0 ? (
          <EmptyState
            title="No announcements yet"
            description="Cohort updates from staff will appear here."
            actionLabel="View notifications"
            actionHref="/portal/notifications"
          />
        ) : (
          <div className="mt-4 space-y-3">
            {announcements.slice(0, 3).map((item: { id: string; title: string; body: string }) => (
              <div key={item.id} className="rounded-xl border border-[var(--voci-border)] p-4">
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-sm text-[var(--voci-muted)]">{item.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
