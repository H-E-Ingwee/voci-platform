import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { Card, CardTitle } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
export default async function PortalDashboard() {
  const profile = await getCurrentProfile();
  const upcoming = [...demoStore.sessions]
    .filter((s) => new Date(s.starts_at) >= new Date())
    .sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime())[0];

  const myAssessment = demoStore.voiceAssessments.find((a) => a.user_id === profile?.id);
  const announcements = demoStore.announcements;
  const attended = [...demoStore.attendance.values()].filter((set) => set.has(profile!.id)).length;
  const sessionRate = demoStore.sessions.length
    ? Math.round((attended / demoStore.sessions.length) * 100)
    : 0;
  const voiceProgress = myAssessment ? Math.round((myAssessment.total_score / 40) * 100) : 0;
  const sidebarLinks = [
    { href: "/portal/sessions", label: "Sessions" },
    { href: "/portal/assignments", label: "Assignments" },
    { href: "/portal/growth", label: "My growth" },
    { href: "/portal/hubs", label: "Hubs" },
  ];

  return (
    <div>
      <div className="rounded-[2rem] bg-gradient-to-br from-[var(--voci-light-blue)] via-white to-white p-8 shadow-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Portal dashboard</p>
            <h1 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">
              Welcome back, {profile?.full_name.split(" ")[0]}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--voci-navy)]/75">
              {demoStore.cohort.name} · your personalised engagement, progress, and community updates in one place.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="rounded-3xl bg-white/95 p-5 shadow-sm border border-[var(--voci-blue)]/10">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--voci-gold)]">Attendance</p>
              <p className="mt-3 text-3xl font-bold text-[var(--voci-dark-blue)]">{sessionRate}%</p>
              <p className="text-sm text-[var(--voci-navy)]/70">Sessions attended</p>
            </div>
            <div className="rounded-3xl bg-white/95 p-5 shadow-sm border border-[var(--voci-gold)]/10">
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--voci-gold)]">Voice progress</p>
              <p className="mt-3 text-3xl font-bold text-[var(--voci-gold)]">{voiceProgress}%</p>
              <p className="text-sm text-[var(--voci-navy)]/70">Current assessment score</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
          <Card className="space-y-6 p-8 bg-white/95 border border-[var(--voci-blue)]/5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Upcoming focus</p>
                <h2 className="mt-2 text-2xl font-semibold">What to prioritise this week</h2>
              </div>
              <span className="rounded-full bg-[var(--voci-blue)]/10 px-4 py-1 text-sm font-semibold text-[var(--voci-blue)]">
                {demoStore.assignments.length} active tasks
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-[var(--voci-blue)]/5 p-4">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-blue)]">Voice level</p>
                <p className="mt-3 text-xl font-semibold text-[var(--voci-gold)]">
                  {myAssessment ? `Level ${myAssessment.voice_level}` : "Pending"}
                </p>
                <p className="mt-1 text-sm text-[var(--voci-navy)]/70">
                  {myAssessment ? VOICE_LEVEL_NAMES[myAssessment.voice_level] : "Assessment will populate soon."}
                </p>
              </div>
              <div className="rounded-3xl bg-[var(--voci-gold)]/10 p-4">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Attendance pulse</p>
                <p className="mt-3 text-xl font-semibold text-[var(--voci-dark-blue)]">{attended}/{demoStore.sessions.length}</p>
                <p className="mt-1 text-sm text-[var(--voci-navy)]/70">Sessions checked in</p>
              </div>
            </div>

            {upcoming ? (
              <div className="rounded-3xl border border-[var(--voci-navy)]/10 bg-[var(--voci-navy)]/5 p-4">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-blue)]">Next session</p>
                <p className="mt-3 text-lg font-semibold">{upcoming.title}</p>
                <p className="mt-1 text-sm text-[var(--voci-navy)]/70">{formatDateTime(upcoming.starts_at)}</p>
                {upcoming.meet_url && (
                  <a href={upcoming.meet_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[var(--voci-gold)] hover:underline">
                    Join Google Meet →
                  </a>
                )}
              </div>
            ) : (
              <div className="rounded-3xl border border-[var(--voci-navy)]/10 bg-[var(--voci-navy)]/5 p-4">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-blue)]">Next session</p>
                <p className="mt-3 text-lg font-semibold text-[var(--voci-navy)]">No upcoming sessions scheduled.</p>
              </div>
            )}
          </Card>

          <Card className="space-y-5 p-6 bg-[var(--voci-navy)]/5 border border-[var(--voci-navy)]/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Notifications</p>
                <h2 className="mt-2 text-xl font-semibold">Announcements</h2>
              </div>
            </div>
            <div className="space-y-4">
              {announcements.map((item) => (
                <div key={item.id} className="rounded-3xl bg-white/90 p-4 shadow-sm">
                  <p className="text-sm font-semibold text-[var(--voci-dark-blue)]">{item.title}</p>
                  <p className="mt-1 text-sm text-[var(--voci-navy)]/75">{item.body}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sidebarLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-3xl bg-white p-6 text-sm font-semibold text-[var(--voci-dark-blue)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
