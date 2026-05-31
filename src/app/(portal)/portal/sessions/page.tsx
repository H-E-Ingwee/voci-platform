import { demoStore } from "@/lib/demo-store";
import { getCurrentProfile } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { SessionCheckIn } from "@/components/portal/session-check-in";

export default async function SessionsPage() {
  const profile = await getCurrentProfile();
  const sessions = [...demoStore.sessions].sort(
    (a, b) => new Date(b.starts_at).getTime() - new Date(a.starts_at).getTime()
  );
  const checkedCount = sessions.filter((session) => demoStore.attendance.get(session.id)?.has(profile!.id)).length;
  const attendanceRate = sessions.length ? Math.round((checkedCount / sessions.length) * 100) : 0;
  const upcoming = sessions.filter((s) => new Date(s.starts_at) >= new Date()).slice(0, 3);

  return (
    <div>
      <div className="rounded-[2rem] bg-[var(--voci-gold)]/10 p-8 shadow-lg">
        <h1 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">Sessions</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--voci-navy)]/75">
          Cohort timeline — check in as you attend, track progress, and keep pace with the programme.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white/90 p-6 shadow-sm border border-[var(--voci-blue)]/10">
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-blue)]">Attendance score</p>
            <p className="mt-3 text-3xl font-bold text-[var(--voci-dark-blue)]">{attendanceRate}%</p>
            <p className="mt-2 text-sm text-[var(--voci-navy)]/70">{checkedCount}/{sessions.length} sessions checked in</p>
          </div>
          <div className="rounded-3xl bg-white/90 p-6 shadow-sm border border-[var(--voci-gold)]/10">
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Next sessions</p>
            <ul className="mt-4 space-y-3 text-sm text-[var(--voci-navy)]/80">
              {upcoming.length === 0 ? (
                <li>No upcoming sessions yet.</li>
              ) : (
                upcoming.map((session) => (
                  <li key={session.id} className="rounded-3xl bg-[var(--voci-navy)]/5 p-3">
                    <p className="font-semibold">{session.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.24em] text-[var(--voci-blue)]">{formatDateTime(session.starts_at)}</p>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {sessions.map((s) => {
          const checked = demoStore.attendance.get(s.id)?.has(profile!.id);
          return (
            <Card key={s.id} className="rounded-[1.75rem] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-xl">
                  <span className="text-xs font-semibold uppercase text-[var(--voci-gold)]">{s.pillar}</span>
                  <h2 className="mt-2 font-display text-xl font-semibold text-[var(--voci-dark-blue)]">{s.title}</h2>
                  <p className="mt-2 text-sm text-[var(--voci-navy)]/70">{formatDateTime(s.starts_at)} · {s.session_type}</p>
                  {s.meet_url && (
                    <a href={s.meet_url} className="mt-3 inline-flex text-sm text-[var(--voci-gold)] hover:underline">
                      Meet link
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <SessionCheckIn sessionId={s.id} checked={!!checked} />
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${checked ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}`}>
                    {checked ? "Checked in" : "Not checked in"}
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
