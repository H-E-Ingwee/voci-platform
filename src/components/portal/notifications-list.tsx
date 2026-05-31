"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { markNotificationReadAction } from "@/app/actions/announcements";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/utils";

type NotificationItem = {
  id: string;
  type: "announcement" | "reminder";
  title: string;
  body: string;
  date: string;
  read: boolean;
  announcementId?: string;
};

export function NotificationsList({ items }: { items: NotificationItem[] }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <EmptyState
        title="You're all caught up"
        description="No new announcements or reminders right now."
        actionLabel="View sessions"
        actionHref="/portal/sessions"
      />
    );
  }

  function markRead(announcementId: string) {
    start(async () => {
      await markNotificationReadAction(announcementId);
      router.refresh();
    });
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Card
          key={item.id}
          className={`p-5 ${!item.read && item.type === "announcement" ? "border-[var(--voci-blue)]/30" : ""}`}
          onClick={() => {
            if (item.type === "announcement" && item.announcementId && !item.read) {
              markRead(item.announcementId);
            }
          }}
          role={item.type === "announcement" ? "button" : undefined}
          tabIndex={item.type === "announcement" && !item.read ? 0 : undefined}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={item.type === "announcement" ? "blue" : "gold"}>{item.type}</Badge>
            {!item.read && item.type === "announcement" && <Badge variant="red">New</Badge>}
            <span className="text-xs text-[var(--voci-muted)]">{formatDateTime(item.date)}</span>
          </div>
          <p className="mt-2 font-semibold">{item.title}</p>
          <p className="mt-1 text-sm text-[var(--voci-muted)]">{item.body}</p>
          {item.type === "reminder" && (
            <Link href="/portal/assignments" className="mt-3 inline-block text-sm font-semibold text-[var(--voci-blue)]">
              Go to assignments →
            </Link>
          )}
        </Card>
      ))}
      {pending && <p className="text-xs text-[var(--voci-muted)]">Updating…</p>}
    </div>
  );
}
