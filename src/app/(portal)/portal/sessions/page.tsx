import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { SessionsTimeline } from "@/components/portal/sessions-timeline";
import { getSessions, getAttendanceMap } from "@/lib/data/portal";

export default async function SessionsPage() {
  const profile = await getCurrentProfile();
  const sessions = await getSessions();
  const sorted = [...sessions].sort((a, b) => new Date(a.starts_at).getTime() - new Date(b.starts_at).getTime());
  const attendanceMap = await getAttendanceMap(profile!.id);
  const checkedCount = sorted.filter((s) => attendanceMap[s.id]).length;
  const attendanceRate = sorted.length ? Math.round((checkedCount / sorted.length) * 100) : 0;

  return (
    <div>
      <PageHeader
        title="Sessions"
        description="Cohort timeline — check in, track progress, and access session resources."
        action={<Badge variant={attendanceRate >= 90 ? "success" : attendanceRate >= 75 ? "gold" : "warning"}>{attendanceRate}% attendance</Badge>}
      />
      {sorted.length === 0 ? (
        <EmptyState
          title="No sessions yet"
          description="Your cohort schedule will appear here when sessions are published."
        />
      ) : (
        <SessionsTimeline sessions={sorted} attendanceMap={attendanceMap} />
      )}
    </div>
  );
}
