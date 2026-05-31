import { getSessions, getMembers } from "@/lib/data/portal";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/utils";
import { CreateSessionForm } from "@/components/admin/create-session";
import { AdminSessionsClient } from "@/components/admin/admin-sessions-client";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";

export default async function AdminSessionsPage() {
  const sessions = await getSessions();
  const members = (await getMembers()).filter((m) => m.role === "member");

  const attendanceBySession = new Map<string, Set<string>>();
  if (hasAdminClient() && sessions.length) {
    const admin = createAdminClient();
    const { data } = await admin
      .from("attendance")
      .select("session_id, user_id")
      .in(
        "session_id",
        sessions.map((s) => s.id)
      )
      .eq("status", "present");
    for (const row of data ?? []) {
      const sid = String(row.session_id);
      const set = attendanceBySession.get(sid) ?? new Set();
      set.add(String(row.user_id));
      attendanceBySession.set(sid, set);
    }
  }

  return (
    <div>
      <PageHeader title="Session manager" description="Schedule sessions and mark attendance per roster." />
      <CreateSessionForm />
      {sessions.length === 0 ? (
        <EmptyState
          title="No sessions scheduled"
          description="Create your first cohort session using the form above."
          className="mt-8"
        />
      ) : (
        <AdminSessionsClient
          sessions={sessions.map((s) => ({
            ...s,
            formattedDate: formatDateTime(s.starts_at),
            presentIds: [...(attendanceBySession.get(s.id) ?? new Set())],
          }))}
          members={members}
        />
      )}
    </div>
  );
}
