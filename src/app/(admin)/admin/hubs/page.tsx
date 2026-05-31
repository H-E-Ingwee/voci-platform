import { getHubs, getHubPosts, getHubPostEngagement } from "@/lib/data/portal";
import { AdminHubsClient } from "@/components/admin/admin-hubs-client";

export default async function AdminHubsPage() {
  const [hubs, posts] = await Promise.all([getHubs(), getHubPosts(undefined, { includeHidden: true })]);
  const engagement = await getHubPostEngagement(posts.map((p) => p.id));

  return (
    <AdminHubsClient
      hubs={hubs}
      posts={posts}
      commentCounts={Object.fromEntries(engagement.comments)}
      reactionCounts={Object.fromEntries(engagement.reactions)}
    />
  );
}
