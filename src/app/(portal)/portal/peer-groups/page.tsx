import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";

const demoGroup = {
  name: "Peer Group Alpha",
  leader: "ELT Facilitator",
  book: "The Assignment — Mike Murdock",
  challenge: "31-day reading challenge: one chapter per day",
  dayProgress: 18,
  members: ["Demo Member", "Member 2", "Member 3", "Member 4"],
};

export default function PeerGroupsPage() {
  const pct = Math.round((demoGroup.dayProgress / 31) * 100);

  return (
    <div>
      <PageHeader
        title="Peer Mentorship Groups"
        description="Accountability, reading culture, and reflection sharing beyond formal sessions."
      />
      <Card className="p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">{demoGroup.name}</h2>
            <p className="mt-2 text-sm"><strong>Leader:</strong> {demoGroup.leader}</p>
            <p className="mt-2 text-sm"><strong>Reading:</strong> {demoGroup.book}</p>
            <p className="text-sm text-[var(--voci-muted)]">{demoGroup.challenge}</p>
          </div>
          <ProgressRing value={pct} label={`Day ${demoGroup.dayProgress}/31`} sublabel="Reading challenge" />
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between text-sm">
            <span>Challenge progress</span>
            <span>{pct}%</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-[var(--voci-light-blue)]">
            <div className="h-full rounded-full bg-[var(--voci-blue)]" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="mt-8">
          <p className="font-semibold">Members</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {demoGroup.members.map((m) => (
              <div key={m} className="flex items-center gap-2 rounded-full bg-[var(--voci-light-blue)] px-3 py-1.5 text-sm">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--voci-blue)] text-xs font-bold text-white">
                  {m.charAt(0)}
                </div>
                {m}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-[var(--voci-gold)]/10 p-5">
          <p className="text-sm font-bold uppercase text-[var(--voci-gold)]">This week&apos;s reflection prompt</p>
          <p className="mt-2 text-sm text-[var(--voci-muted)]">
            Share one insight from your reading in the group channel or hub post. What assignment from the book challenged you most?
          </p>
        </div>
      </Card>
    </div>
  );
}
