"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { addHubCommentAction, toggleHubReactionAction, deleteHubPostAction } from "@/app/actions/hub-engagement";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";
import { formatDateTime } from "@/lib/utils";
import { Heart, Trash2 } from "lucide-react";

export function HubPostCard({
  post,
  commentCount,
  reactionCount,
  canDelete,
}: {
  post: { id: string; title?: string; body: string; author_name?: string; created_at: string; author_id: string };
  commentCount: number;
  reactionCount: number;
  canDelete: boolean;
}) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <div className="rounded-2xl border border-[var(--voci-border)] bg-white p-6 shadow-sm">
      {post.title && <h3 className="font-semibold text-[var(--voci-dark-blue)]">{post.title}</h3>}
      <p className="mt-2 whitespace-pre-wrap text-sm">{post.body}</p>
      <p className="mt-4 text-xs text-[var(--voci-muted)]">
        {post.author_name} · {formatDateTime(post.created_at)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          size="sm"
          variant="outline"
          disabled={pending}
          onClick={() =>
            start(async () => {
              await toggleHubReactionAction(post.id);
              router.refresh();
            })
          }
          className="gap-1"
        >
          <Heart size={14} /> {reactionCount}
        </Button>
        <span className="text-xs text-[var(--voci-muted)]">{commentCount} comment{commentCount !== 1 ? "s" : ""}</span>
        {canDelete && (
          <Button
            size="sm"
            variant="ghost"
            disabled={pending}
            onClick={() =>
              start(async () => {
                const res = await deleteHubPostAction(post.id);
                if (res.error) showToast(res.error, "error");
                else {
                  showToast("Post removed", "success");
                  router.refresh();
                }
              })
            }
            aria-label="Delete post"
          >
            <Trash2 size={14} />
          </Button>
        )}
      </div>
      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          fd.set("post_id", post.id);
          start(async () => {
            const res = await addHubCommentAction(fd);
            if (res.error) showToast(res.error, "error");
            else {
              showToast("Comment added", "success");
              (e.target as HTMLFormElement).reset();
              router.refresh();
            }
          });
        }}
      >
        <Textarea name="body" placeholder="Add a comment…" rows={2} className="flex-1" required />
        <Button type="submit" size="sm" disabled={pending}>
          Reply
        </Button>
      </form>
    </div>
  );
}
