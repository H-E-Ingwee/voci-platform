import { notFound } from "next/navigation";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { HubPostForm } from "@/components/portal/hub-post-form";

export default async function HubDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const hub = demoStore.hubs.find((h) => h.slug === slug);
  if (!hub) notFound();

  const posts = demoStore.hubPosts.filter((p) => p.hub_id === hub.id);
  const postCount = posts.length;

  return (
    <div>
      <div className="rounded-[2rem] bg-[var(--voci-blue)]/5 p-8 shadow-lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{hub.icon}</span>
            <div>
              <h1 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">{hub.name}</h1>
              <p className="mt-2 text-sm text-[var(--voci-navy)]/75">{hub.description}</p>
            </div>
          </div>
          <div className="rounded-3xl bg-white/95 p-4 text-sm shadow-sm border border-[var(--voci-gold)]/20">
            <p className="font-semibold text-[var(--voci-dark-blue)]">Hub momentum</p>
            <p className="mt-2 text-3xl font-bold text-[var(--voci-gold)]">{postCount}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--voci-navy)]/70">posts this cycle</p>
          </div>
        </div>
      </div>

      <Card className="mt-8 rounded-[2rem] bg-white/95 p-6 shadow-sm border border-[var(--voci-blue)]/10">
        <h2 className="text-xl font-semibold text-[var(--voci-dark-blue)]">Share an update</h2>
        <p className="mt-2 text-sm text-[var(--voci-navy)]/70">
          Post your reflection, resource link, or quick insight for the hub community.
        </p>
        <div className="mt-6">
          <HubPostForm hubId={hub.id} />
        </div>
      </Card>

      <div className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <Card className="rounded-[1.75rem] p-6 text-[var(--voci-navy)]/75">
            <p className="font-semibold">No posts yet</p>
            <p className="mt-2 text-sm">Kickstart the conversation with your first hub insight.</p>
          </Card>
        ) : (
          posts.map((p) => (
            <Card key={p.id} className="rounded-[1.75rem] p-6">
              {p.title && <h3 className="font-semibold text-[var(--voci-dark-blue)]">{p.title}</h3>}
              <p className="mt-2 text-sm text-[var(--voci-navy)]/80 whitespace-pre-wrap">{p.body}</p>
              <p className="mt-4 text-xs text-[var(--voci-navy)]/50">
                {p.author_name} · {formatDateTime(p.created_at)}
              </p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
