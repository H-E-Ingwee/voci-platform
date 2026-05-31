"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { addHubCommentAction, toggleHubReactionAction, deleteHubPostAction } from "@/app/actions/hub-engagement";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { showToast } from "@/components/ui/toast";
import { formatDateTime } from "@/lib/utils";
import type { HubComment } from "@/lib/types";
import { Heart, Trash2, Pin, MessageCircle } from "lucide-react";

export function HubPostCard({
  post,
  comments,
  commentCount,
  reactionCount,
  userLiked,
  canDelete,
  hubSlug,
}: {
  post: {
    id: string;
    title?: string;
    body: string;
    image_url?: string;
    author_name?: string;
    created_at: string;
    author_id: string;
    pinned?: boolean;
  };
  comments: HubComment[];
  commentCount: number;
  reactionCount: number;
  userLiked: boolean;
  canDelete: boolean;
  hubSlug: string;
}) {
  const [pending, start] = useTransition();
  const [showComments, setShowComments] = useState(comments.length > 0);
  const router = useRouter();

  return (
    <div className="rounded-2xl border border-[var(--voci-border)] bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        {post.pinned && (
          <Badge variant="gold" className="gap-1">
            <Pin className="h-3 w-3" /> Pinned
          </Badge>
        )}
        {post.title && <h3 className="font-semibold text-[var(--voci-dark-blue)]">{post.title}</h3>}
      </div>
      {post.body && post.body !== "Shared a photo" && (
        <p className="mt-2 whitespace-pre-wrap text-sm">{post.body}</p>
      )}
      {post.image_url && (
        <div className="relative mt-4 overflow-hidden rounded-xl border border-[var(--voci-border)]">
          <Image
            src={post.image_url}
            alt={post.title ?? "Hub post photo"}
            width={800}
            height={500}
            className="h-auto max-h-96 w-full object-cover"
            unoptimized={post.image_url.startsWith("data:")}
          />
        </div>
      )}
      <p className="mt-4 text-xs text-[var(--voci-muted)]">
        {post.author_name} · {formatDateTime(post.created_at)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          size="sm"
          variant={userLiked ? "primary" : "outline"}
          disabled={pending}
          onClick={() =>
            start(async () => {
              const res = await toggleHubReactionAction(post.id, hubSlug);
              if (res.error) showToast(res.error, "error");
              else router.refresh();
            })
          }
          className="gap-1"
        >
          <Heart size={14} className={userLiked ? "fill-current" : ""} /> {reactionCount}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={pending}
          onClick={() => setShowComments((v) => !v)}
          className="gap-1 text-[var(--voci-muted)]"
        >
          <MessageCircle size={14} /> {commentCount} comment{commentCount !== 1 ? "s" : ""}
        </Button>
        {canDelete && (
          <Button
            size="sm"
            variant="ghost"
            disabled={pending}
            onClick={() =>
              start(async () => {
                const res = await deleteHubPostAction(post.id, hubSlug);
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

      {showComments && comments.length > 0 && (
        <ul className="mt-4 space-y-3 border-t border-[var(--voci-border)] pt-4">
          {comments.map((c) => (
            <li key={c.id} className="rounded-xl bg-[var(--voci-light-blue)]/60 px-4 py-3">
              <p className="text-sm whitespace-pre-wrap">{c.body}</p>
              <p className="mt-2 text-xs text-[var(--voci-muted)]">
                {c.author_name ?? "Member"} · {formatDateTime(c.created_at)}
              </p>
            </li>
          ))}
        </ul>
      )}

      <form
        className="mt-4 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          fd.set("post_id", post.id);
          fd.set("hub_slug", hubSlug);
          start(async () => {
            const res = await addHubCommentAction(fd);
            if (res.error) showToast(res.error, "error");
            else {
              showToast("Comment added", "success");
              (e.target as HTMLFormElement).reset();
              setShowComments(true);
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
