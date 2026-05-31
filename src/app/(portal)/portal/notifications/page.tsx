import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import { NotificationsList } from "@/components/portal/notifications-list";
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
      announcementId: a.id,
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
      <NotificationsList items={items} />
    </div>
  );
}
