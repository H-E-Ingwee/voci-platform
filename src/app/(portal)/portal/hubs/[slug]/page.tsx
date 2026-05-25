import { notFound } from "next/navigation";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { HubPostForm } from "@/components/portal/hub-post-form";

export default async function HubDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hub = demoStore.hubs.find((h) => h.slug === slug);
  if (!hub) notFound();

  const posts = demoStore.hubPosts.filter((p) => p.hub_id === hub.id);

  return (
    <div>
      <span className="text-4xl">{hub.icon}</span>
      <h1 className="font-display text-3xl font-bold">{hub.name}</h1>
      <p className="mt-2 text-[var(--voci-navy)]/70">{hub.description}</p>

      <HubPostForm hubId={hub.id} />

      <div className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <p className="text-sm text-[var(--voci-navy)]/60">No posts yet. Share a weekly insight in your area of interest.</p>
        ) : (
          posts.map((p) => (
            <Card key={p.id}>
              {p.title && <h3 className="font-semibold">{p.title}</h3>}
              <p className="mt-1 text-sm whitespace-pre-wrap">{p.body}</p>
              <p className="mt-2 text-xs text-[var(--voci-navy)]/50">
                {p.author_name} · {formatDateTime(p.created_at)}
              </p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
