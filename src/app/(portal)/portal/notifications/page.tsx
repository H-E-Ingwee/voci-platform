import { demoStore } from "@/lib/demo-store";
import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";

export default async function NotificationsPage() {
  const profile = await getCurrentProfile();
  const pendingCount = demoStore.assignments.filter((a) => {
    const sub = demoStore.submissions.find((s) => s.assignment_id === a.id && s.user_id === profile!.id);
    return !sub || sub.status === "draft";
  }).length;

  const items = [
    ...demoStore.announcements.map((a) => ({
      id: a.id,
      type: "announcement" as const,
      title: a.title,
      body: a.body,
      date: a.published_at,
    })),
    ...demoStore.assignments
      .filter((a) => a.due_at)
      .map((a) => ({
        id: `due-${a.id}`,
        type: "reminder" as const,
        title: `Assignment due: ${a.title}`,
        body: a.description ?? "Submit before the deadline.",
        date: a.due_at!,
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
          <Card key={item.id} className="p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={item.type === "announcement" ? "blue" : "gold"}>
                {item.type === "announcement" ? "Announcement" : "Reminder"}
              </Badge>
              <span className="text-xs text-[var(--voci-muted)]">{formatDateTime(item.date)}</span>
            </div>
            <p className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{item.title}</p>
            <p className="mt-1 text-sm text-[var(--voci-muted)]">{item.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
