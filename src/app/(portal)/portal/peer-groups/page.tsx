import { Card } from "@/components/ui/card";

const demoGroup = {
  name: "Peer Group Alpha",
  leader: "ELT Facilitator",
  book: "The Assignment — Mike Murdock",
  challenge: "31-day reading challenge: one chapter per day",
  members: ["Demo Member", "Member 2", "Member 3"],
};

export default function PeerGroupsPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Peer Mentorship Groups</h1>
      <p className="mt-2 text-sm text-[var(--voci-navy)]/70">
        Accountability, reading culture, and reflection sharing beyond formal sessions.
      </p>
      <Card className="mt-8">
        <h2 className="font-display text-xl font-semibold">{demoGroup.name}</h2>
        <p className="mt-2 text-sm"><strong>Leader:</strong> {demoGroup.leader}</p>
        <p className="mt-2 text-sm"><strong>Reading:</strong> {demoGroup.book}</p>
        <p className="mt-1 text-sm text-[var(--voci-navy)]/70">{demoGroup.challenge}</p>
        <h3 className="mt-6 font-semibold">Members</h3>
        <ul className="mt-2 space-y-1 text-sm">
          {demoGroup.members.map((m) => (
            <li key={m}>• {m}</li>
          ))}
        </ul>
        <div className="mt-6 rounded-lg bg-[var(--voci-cream)] p-4">
          <p className="text-sm font-medium">This week</p>
          <p className="text-sm text-[var(--voci-navy)]/70">
            Share one reflection from your reading in the group channel or hub post.
          </p>
        </div>
      </Card>
    </div>
  );
}
