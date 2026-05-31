import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { HubPostForm } from "@/components/portal/hub-post-form";
import { getHubs, getHubPosts } from "@/lib/data/portal";

export default async function HubDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const hubs = await getHubs();
  const hub = hubs.find((h) => h.slug === slug);
  if (!hub) notFound();

  const posts = await getHubPosts(hub.id);

  return (
    <div>
      <div className="rounded-2xl bg-[var(--voci-blue)]/5 p-8 shadow-lg">
        <div className="flex items-center gap-4">
          <span className="text-5xl">{hub.icon}</span>
          <div>
            <h1 className="font-display text-4xl font-bold">{hub.name}</h1>
            <p className="mt-2 text-sm text-[var(--voci-muted)]">{hub.description}</p>
          </div>
        </div>
      </div>

      <Card className="mt-8 p-6">
        <h2 className="text-xl font-semibold">Share an update</h2>
        <HubPostForm hubId={hub.id} />
      </Card>

      <div className="mt-8 space-y-4">
        {posts.length === 0 ? (
          <Card className="p-6"><p className="font-semibold">No posts yet</p></Card>
        ) : (
          posts.map((p) => (
            <Card key={p.id} className="p-6">
              {p.title && <h3 className="font-semibold">{p.title}</h3>}
              <p className="mt-2 whitespace-pre-wrap text-sm">{p.body}</p>
              <p className="mt-4 text-xs text-[var(--voci-muted)]">{p.author_name} · {formatDateTime(p.created_at)}</p>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
