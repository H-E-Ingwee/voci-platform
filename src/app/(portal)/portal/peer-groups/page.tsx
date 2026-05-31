import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { ProgressRing } from "@/components/ui/progress-ring";
import { EmptyState } from "@/components/ui/empty-state";
import { getPeerGroups, getReadingChallengeProgress } from "@/lib/data/portal";

export default async function PeerGroupsPage() {
  const groups = await getPeerGroups();

  if (groups.length === 0) {
    return (
      <div>
        <PageHeader
          title="Peer Mentorship Groups"
          description="Accountability, reading culture, and reflection sharing beyond formal sessions."
        />
        <EmptyState
          title="No peer group assigned yet"
          description="Your cohort coordinator will assign you to a peer group soon."
          actionLabel="Visit hubs"
          actionHref="/portal/hubs"
        />
      </div>
    );
  }

  const group = groups[0];
  const { day: dayProgress, totalDays, pct } = getReadingChallengeProgress();

  return (
    <div>
      <PageHeader
        title="Peer Mentorship Groups"
        description="Accountability, reading culture, and reflection sharing beyond formal sessions."
      />
      <Panel className="p-8">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)]">{group.name}</h2>
            {group.leader_name && (
              <p className="mt-2 text-sm"><strong>Leader:</strong> {group.leader_name}</p>
            )}
            {group.reading_challenge && (
              <p className="mt-2 text-sm text-[var(--voci-muted)]">{group.reading_challenge}</p>
            )}
          </div>
          <ProgressRing value={pct} label={`Day ${dayProgress}/${totalDays}`} sublabel="Reading challenge" />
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
            {group.members.map((m) => (
              <div key={m.id} className="flex items-center gap-2 rounded-full bg-[var(--voci-light-blue)] px-3 py-1.5 text-sm">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--voci-blue)] text-xs font-bold text-white">
                  {m.full_name.charAt(0)}
                </div>
                {m.full_name}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-[var(--voci-gold)]/10 p-5">
          <p className="text-sm font-bold uppercase text-[var(--voci-gold)]">This week&apos;s reflection prompt</p>
          <p className="mt-2 text-sm text-[var(--voci-muted)]">
            Share one insight from your reading in the group channel or hub post.
          </p>
        </div>
      </Panel>
    </div>
  );
}
