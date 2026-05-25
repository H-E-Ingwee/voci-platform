import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";

const events = [
  {
    title: "VOCI Speaker Series #1",
    description: "Know Yourself Early — Foundation for Influence, Exposure & Skill Mastery",
    starts_at: "2026-03-01T18:00:00+03:00",
    type: "Speaker Series",
  },
  {
    title: "Constitution Launch",
    description: "Official launch of VOCI Constitution 2035",
    starts_at: "2026-02-05T16:00:00+03:00",
    type: "Milestone",
  },
  {
    title: "Outdoor Team Building",
    description: "Cohort bonding and leadership challenges",
    starts_at: "2026-03-21T09:00:00+03:00",
    type: "Event",
  },
];

export default function EventsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Events</h1>
      <p className="mt-4 text-[var(--voci-navy)]/80">Speaker Series, milestones, and cohort events.</p>
      <div className="mt-10 space-y-4">
        {events.map((e) => (
          <Card key={e.title}>
            <span className="text-xs font-semibold uppercase text-[var(--voci-gold)]">{e.type}</span>
            <h2 className="mt-1 font-display text-xl font-semibold">{e.title}</h2>
            <p className="mt-2 text-sm text-[var(--voci-navy)]/70">{e.description}</p>
            <p className="mt-3 text-sm font-medium">{formatDateTime(e.starts_at)}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
