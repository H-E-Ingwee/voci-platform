import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { getHubs, getHubActivityCounts } from "@/lib/data/portal";

export default async function HubsPage() {
  const [hubs, activity] = await Promise.all([getHubs(), getHubActivityCounts()]);

  return (
    <div>
      <PageHeader
        title="VOCI Hubs"
        description="Sector-focused communities for depth beyond formal sessions — share updates, photos, and peer feedback."
      />
      {hubs.length === 0 ? (
        <EmptyState title="No hubs configured" description="Hub channels will appear when your cohort is set up." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {hubs.map((h) => {
            const postCount = activity[h.id] ?? 0;
            return (
              <Link key={h.id} href={`/portal/hubs/${h.slug}`}>
                <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-3xl">{h.icon}</span>
                    {postCount > 0 && (
                      <Badge variant="outline">{postCount} post{postCount !== 1 ? "s" : ""}</Badge>
                    )}
                  </div>
                  <h2 className="mt-2 font-display text-lg font-semibold">{h.name}</h2>
                  <p className="text-sm text-[var(--voci-muted)]">{h.description}</p>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
