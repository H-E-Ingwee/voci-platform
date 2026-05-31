import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getHubs } from "@/lib/data/portal";

export default async function HubsPage() {
  const hubs = await getHubs();

  return (
    <div>
      <PageHeader title="VOCI Hubs" description="Four hubs for depth beyond formal sessions." />
      {hubs.length === 0 ? (
        <EmptyState title="No hubs configured" description="Hub channels will appear when your cohort is set up." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {hubs.map((h) => (
            <Link key={h.id} href={`/portal/hubs/${h.slug}`}>
              <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-lg">
                <span className="text-3xl">{h.icon}</span>
                <h2 className="mt-2 font-display text-lg font-semibold">{h.name}</h2>
                <p className="text-sm text-[var(--voci-muted)]">{h.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
