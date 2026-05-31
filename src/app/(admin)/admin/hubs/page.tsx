import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/utils";
import { getHubs, getHubPosts } from "@/lib/data/portal";

export default async function AdminHubsPage() {
  const [hubs, posts] = await Promise.all([getHubs(), getHubPosts()]);

  return (
    <div>
      <PageHeader title="Hub moderation" description="Review community posts across all hubs." />
      {posts.length === 0 ? (
        <EmptyState title="No hub posts" description="Member posts will appear here for moderation." />
      ) : (
        <div className="space-y-3">
          {posts.map((p) => {
            const hub = hubs.find((h) => h.id === p.hub_id);
            return (
              <Panel key={p.id}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="text-xs font-bold uppercase text-[var(--voci-blue)]">{hub?.name ?? "Hub"}</p>
                  <Link href={`/portal/hubs/${hub?.slug ?? ""}`} className="text-sm font-semibold text-[var(--voci-blue)]">
                    View hub →
                  </Link>
                </div>
                {p.title && <p className="mt-2 font-semibold">{p.title}</p>}
                <p className="mt-1 line-clamp-3 text-sm text-[var(--voci-muted)]">{p.body}</p>
                <p className="mt-2 text-xs text-[var(--voci-muted)]">
                  {p.author_name} · {formatDateTime(p.created_at)}
                </p>
              </Panel>
            );
          })}
        </div>
      )}
    </div>
  );
}
