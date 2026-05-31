import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import { getAnnouncements, getAssignments, getSubmissions, getNotificationReads } from "@/lib/data/portal";

export default async function NotificationsPage() {
  const profile = await getCurrentProfile();
  const [announcements, assignments, submissions, readIds] = await Promise.all([
    getAnnouncements(),
    getAssignments(),
    getSubmissions(profile!.id),
    getNotificationReads(profile!.id),
  ]);

  const pendingCount = assignments.filter((a) => {
    const sub = submissions.find((s) => s.assignment_id === a.id);
    return !sub || sub.status === "draft";
  }).length;

  const items = [
    ...announcements.map((a: { id: string; title: string; body: string; published_at: string }) => ({
      id: a.id,
      type: "announcement" as const,
      title: a.title,
      body: a.body,
      date: a.published_at,
      read: readIds.includes(a.id),
    })),
    ...assignments.filter((a) => a.due_at).map((a) => ({
      id: `due-${a.id}`,
      type: "reminder" as const,
      title: `Assignment due: ${a.title}`,
      body: a.description ?? "Submit before the deadline.",
      date: a.due_at!,
      read: false,
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Announcements and assignment reminders."
        action={pendingCount > 0 ? <Badge variant="warning">{pendingCount} pending</Badge> : undefined}
      />
      <div className="space-y-3">
        {items.map((item) => (
          <Card key={item.id} className={`p-5 ${!item.read && item.type === "announcement" ? "border-[var(--voci-blue)]/30" : ""}`}>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={item.type === "announcement" ? "blue" : "gold"}>{item.type}</Badge>
              {!item.read && item.type === "announcement" && <Badge variant="red">New</Badge>}
              <span className="text-xs text-[var(--voci-muted)]">{formatDateTime(item.date)}</span>
            </div>
            <p className="mt-2 font-semibold">{item.title}</p>
            <p className="mt-1 text-sm text-[var(--voci-muted)]">{item.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
