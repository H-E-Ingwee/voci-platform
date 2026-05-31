"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";
import { deleteHubPostAction, moderateHubPostAction } from "@/app/actions/hub-engagement";
import { showToast } from "@/components/ui/toast";
import type { Hub, HubPost } from "@/lib/types";
import Link from "next/link";

type PostRow = HubPost & { commentCount: number; reactionCount: number };

export function AdminHubsClient({
  hubs,
  posts,
  commentCounts,
  reactionCounts,
}: {
  hubs: Hub[];
  posts: HubPost[];
  commentCounts: Record<string, number>;
  reactionCounts: Record<string, number>;
}) {
  const [hubFilter, setHubFilter] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [pending, start] = useTransition();
  const router = useRouter();

  const rows: PostRow[] = useMemo(
    () =>
      posts.map((p) => ({
        ...p,
        commentCount: commentCounts[p.id] ?? 0,
        reactionCount: reactionCounts[p.id] ?? 0,
      })),
    [posts, commentCounts, reactionCounts]
  );

  const filtered = rows.filter((p) => {
    if (hubFilter && p.hub_id !== hubFilter) return false;
    if (authorFilter && !(p.author_name ?? "").toLowerCase().includes(authorFilter.toLowerCase())) return false;
    if (statusFilter && (p.status ?? "active") !== statusFilter) return false;
    return true;
  });

  function run(action: () => Promise<{ success?: boolean; error?: string }>) {
    start(async () => {
      const res = await action();
      if (res.success) {
        showToast("Updated", "success");
        router.refresh();
      } else showToast(res.error ?? "Failed", "error");
    });
  }

  return (
    <div>
      <PageHeader title="Hub moderation" description="Review, filter, and moderate community posts across all hubs." />

      <Panel className="mb-6 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="text-xs font-bold uppercase text-[var(--voci-muted)]">Hub</label>
          <Select value={hubFilter} onChange={(e) => setHubFilter(e.target.value)} className="mt-1">
            <option value="">All hubs</option>
            {hubs.map((h) => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </Select>
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-[var(--voci-muted)]">Author</label>
          <Input
            placeholder="Search author…"
            value={authorFilter}
            onChange={(e) => setAuthorFilter(e.target.value)}
            className="mt-1"
          />
        </div>
        <div>
          <label className="text-xs font-bold uppercase text-[var(--voci-muted)]">Status</label>
          <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="mt-1">
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="hidden">Hidden</option>
            <option value="flagged">Flagged</option>
          </Select>
        </div>
      </Panel>

      {filtered.length === 0 ? (
        <EmptyState title="No hub posts" description="Member posts will appear here for moderation." />
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => {
            const hub = hubs.find((h) => h.id === p.hub_id);
            const status = p.status ?? "active";
            return (
              <Panel key={p.id}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-bold uppercase text-[var(--voci-blue)]">{hub?.name ?? "Hub"}</p>
                    {p.pinned && <Badge variant="gold">Pinned</Badge>}
                    {status !== "active" && <Badge variant={status === "flagged" ? "danger" : "outline"}>{status}</Badge>}
                  </div>
                  <Link href={`/portal/hubs/${hub?.slug ?? ""}`} className="text-sm font-semibold text-[var(--voci-blue)]">
                    View hub →
                  </Link>
                </div>
                {p.title && <p className="mt-2 font-semibold">{p.title}</p>}
                <p className="mt-1 line-clamp-3 text-sm text-[var(--voci-muted)]">{p.body}</p>
                {p.image_url && (
                  <p className="mt-1 text-xs text-[var(--voci-blue)]">📷 Includes photo</p>
                )}
                <p className="mt-2 text-xs text-[var(--voci-muted)]">
                  {p.author_name} · {formatDateTime(p.created_at)} · {p.commentCount} comments · {p.reactionCount} reactions
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => moderateHubPostAction(p.id, p.pinned ? "unpin" : "pin"))}>
                    {p.pinned ? "Unpin" : "Pin"}
                  </Button>
                  {status === "active" ? (
                    <>
                      <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => moderateHubPostAction(p.id, "flag"))}>Flag</Button>
                      <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => moderateHubPostAction(p.id, "hide"))}>Hide</Button>
                    </>
                  ) : (
                    <Button size="sm" variant="outline" disabled={pending} onClick={() => run(() => moderateHubPostAction(p.id, "restore"))}>Restore</Button>
                  )}
                  <Button size="sm" variant="danger" disabled={pending} onClick={() => run(() => deleteHubPostAction(p.id))}>Delete</Button>
                </div>
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}
