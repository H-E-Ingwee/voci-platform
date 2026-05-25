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

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Sessions</h1>
      <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Cohort timeline — check in when you attend.</p>
      <div className="mt-8 space-y-4">
        {sessions.map((s) => {
          const checked = demoStore.attendance.get(s.id)?.has(profile!.id);
          return (
            <Card key={s.id}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase text-[var(--voci-gold)]">{s.pillar}</span>
                  <h2 className="font-display text-lg font-semibold">{s.title}</h2>
                  <p className="text-sm text-[var(--voci-navy)]/70">{formatDateTime(s.starts_at)} · {s.session_type}</p>
                  {s.meet_url && (
                    <a href={s.meet_url} className="mt-1 inline-block text-sm text-[var(--voci-navy)] hover:underline">
                      Meet link
                    </a>
                  )}
                </div>
                <SessionCheckIn sessionId={s.id} checked={!!checked} />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
