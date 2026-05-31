import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDateTime } from "@/lib/utils";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
import { Calendar, ClipboardList, MessageSquare, CheckCircle } from "lucide-react";

function attendanceTier(rate: number) {
  if (rate >= 90) return { label: "Exemplary", variant: "success" as const };
  if (rate >= 75) return { label: "Satisfactory", variant: "gold" as const };
  return { label: "At risk", variant: "danger" as const };
}

export default async function PortalDashboard() {
  const profile = await getCurrentProfile();
  const upcoming = [...demoStore.sessions]
    .filter((s) => new Date(s.starts_at) >= new Date())
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())[0];

  const myAssessment = demoStore.voiceAssessments.find((a) => a.user_id === profile?.id);
  const announcements = demoStore.announcements;
  const attended = demoStore.sessions.filter((s) => demoStore.attendance.get(s.id)?.has(profile!.id)).length;
  const sessionRate = demoStore.sessions.length
    ? Math.round((attended / demoStore.sessions.length) * 100)
    : 0;
  const tier = attendanceTier(sessionRate);
  const pendingAssignments = demoStore.assignments.filter((a) => {
    const sub = demoStore.submissions.find((s) => s.assignment_id === a.id && s.user_id === profile!.id);
    return !sub || sub.status === "draft";
  }).length;

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${profile?.full_name.split(" ")[0]}`}
        description={`${demoStore.cohort.name} — your engagement hub`}
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
          <div className="flex flex-wrap items-center gap-4">
            <ProgressRing
              value={sessionRate}
              label="Attendance"
              sublabel={`${attended}/${demoStore.sessions.length} sessions`}
            />
            <div className="flex-1 space-y-3">
              <Badge variant={tier.variant}>Attendance: {tier.label}</Badge>
              {upcoming && (
                <div className="rounded-xl bg-[var(--voci-light-blue)] p-4">
                  <p className="text-xs font-bold uppercase text-[var(--voci-blue)]">Next session</p>
                  <p className="mt-1 font-semibold text-[var(--voci-dark-blue)]">{upcoming.title}</p>
                  <p className="text-sm text-[var(--voci-muted)]">{formatDateTime(upcoming.starts_at)}</p>
                </div>
              )}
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
            <Link href="/portal/sessions">
              <Button variant="outline" className="w-full justify-start gap-2">
                <CheckCircle size={16} /> Check in to session
              </Button>
            </Link>
            <Link href="/portal/assignments">
              <Button variant="outline" className="w-full justify-start gap-2">
                <ClipboardList size={16} /> Submit assignment
              </Button>
            </Link>
            <Link href="/portal/hubs">
              <Button variant="outline" className="w-full justify-start gap-2">
                <MessageSquare size={16} /> Post to hub
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[var(--voci-dark-blue)]">Announcements</h2>
          <Link href="/portal/notifications" className="text-sm font-semibold text-[var(--voci-blue)]">
            View all
          </Link>
        </div>
        <div className="mt-4 space-y-3">
          {announcements.map((item) => (
            <div key={item.id} className="rounded-xl border border-[var(--voci-border)] p-4">
              <p className="font-semibold text-[var(--voci-dark-blue)]">{item.title}</p>
              <p className="mt-1 text-sm text-[var(--voci-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/portal/sessions", label: "Sessions", icon: Calendar },
          { href: "/portal/assignments", label: "Assignments", icon: ClipboardList },
          { href: "/portal/growth", label: "My Growth", icon: CheckCircle },
          { href: "/portal/hubs", label: "Hubs", icon: MessageSquare },
        ].map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Icon size={20} className="text-[var(--voci-blue)]" />
            <span className="font-semibold text-[var(--voci-dark-blue)]">{label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
