import Link from "next/link";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";

export default function HubsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">VOCI Hubs</h1>
      <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Four hubs for depth beyond formal sessions.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {demoStore.hubs.map((h) => (
          <Link key={h.id} href={`/portal/hubs/${h.slug}`}>
            <Card className="transition-shadow hover:shadow-md">
              <span className="text-3xl">{h.icon}</span>
              <h2 className="mt-2 font-display text-lg font-semibold">{h.name}</h2>
              <p className="text-sm text-[var(--voci-navy)]/70">{h.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
