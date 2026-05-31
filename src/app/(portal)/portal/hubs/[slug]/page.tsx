import { notFound } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { HubPostForm } from "@/components/portal/hub-post-form";
import { HubPostCard } from "@/components/portal/hub-post-card";
import { Panel } from "@/components/ui/panel";
import { EmptyState } from "@/components/ui/empty-state";
import {
  getHubs,
  getHubPosts,
  getHubPostEngagement,
  getHubPostComments,
  getUserHubReactions,
} from "@/lib/data/portal";
import { isStaff } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HubDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const profile = await getCurrentProfile();
  const hubs = await getHubs();
  const hub = hubs.find((h) => h.slug === slug);
  if (!hub) notFound();

  const posts = await getHubPosts(hub.id);
  const postIds = posts.map((p) => p.id);
  const [engagement, allComments, likedIds] = await Promise.all([
    getHubPostEngagement(postIds),
    getHubPostComments(postIds),
    profile ? getUserHubReactions(profile.id, postIds) : Promise.resolve(new Set<string>()),
  ]);

  const commentsByPost = new Map<string, typeof allComments>();
  for (const c of allComments) {
    const list = commentsByPost.get(c.post_id) ?? [];
    list.push(c);
    commentsByPost.set(c.post_id, list);
  }

  return (
    <div>
      <Panel className="bg-[var(--voci-blue)]/5 p-8">
        <div className="flex items-center gap-4">
          <span className="text-5xl">{hub.icon}</span>
          <div>
            <h1 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">{hub.name}</h1>
            <p className="mt-2 text-sm text-[var(--voci-muted)]">{hub.description}</p>
          </div>
        </div>
      </Panel>

      <Panel className="mt-8">
        <h2 className="text-xl font-semibold text-[var(--voci-dark-blue)]">Share an update</h2>
        <HubPostForm hubId={hub.id} hubSlug={hub.slug} />
      </Panel>

      <div className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <EmptyState
            title="No posts yet"
            description="Be the first to share a reflection, photo, or resource in this hub."
          />
        ) : (
          posts.map((p) => (
            <HubPostCard
              key={p.id}
              post={p}
              comments={commentsByPost.get(p.id) ?? []}
              commentCount={engagement.comments.get(p.id) ?? 0}
              reactionCount={engagement.reactions.get(p.id) ?? 0}
              userLiked={likedIds.has(p.id)}
              canDelete={p.author_id === profile?.id || isStaff(profile?.role ?? "member")}
              hubSlug={hub.slug}
            />
          ))
        )}
      </div>
    </div>
  );
}
