import { demoStore } from "@/lib/demo-store";
import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { SessionsTimeline } from "@/components/portal/sessions-timeline";

export default async function SessionsPage() {
  const profile = await getCurrentProfile();
  const sessions = [...demoStore.sessions].sort(
    (a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime()
  );
  const checkedCount = sessions.filter((s) => demoStore.attendance.get(s.id)?.has(profile!.id)).length;
  const attendanceRate = sessions.length ? Math.round((checkedCount / sessions.length) * 100) : 0;

  const attendanceMap = Object.fromEntries(
    sessions.map((s) => [s.id, !!demoStore.attendance.get(s.id)?.has(profile!.id)])
  );

  return (
    <div>
      <PageHeader
        title="Sessions"
        description="Cohort timeline — check in, track progress, and access session resources."
        action={<Badge variant={attendanceRate >= 90 ? "success" : attendanceRate >= 75 ? "gold" : "warning"}>{attendanceRate}% attendance</Badge>}
      />
      <SessionsTimeline sessions={sessions} attendanceMap={attendanceMap} userId={profile!.id} />
    </div>
  );
}
