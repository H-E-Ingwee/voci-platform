import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { getVoiceAssessments } from "@/lib/data/portal";

const levels = [
  { level: 1, name: "Seed" },
  { level: 2, name: "Sprout" },
  { level: 3, name: "Voice" },
  { level: 4, name: "Influence" },
  { level: 5, name: "Catalyst" },
];

const criteria = [
  { key: "session_attendance", label: "Session Attendance" },
  { key: "assignment_completion", label: "Assignment Completion" },
  { key: "self_awareness", label: "Self-Awareness" },
  { key: "communication_confidence", label: "Communication Confidence" },
  { key: "personal_brand", label: "Personal Brand Development" },
  { key: "peer_engagement", label: "Peer Group Engagement" },
  { key: "leadership_initiative", label: "Leadership Initiative" },
  { key: "community_impact", label: "Community Impact" },
] as const;

export default async function GrowthPage() {
  const profile = await getCurrentProfile();
  const assessments = await getVoiceAssessments(profile?.id);
  const assessment = assessments[0];
  const previous = assessments[1];
  const scoreTrend = previous ? assessment.total_score - previous.total_score : null;

  return (
    <div>
      <PageHeader title="My Growth" description="VOCI Voice Levels™ — confidential development map." />
      {!assessment ? (
        <EmptyState
          title="Growth assessment pending"
          description="Your ELT facilitator will complete your first Voice Levels assessment soon."
          actionLabel="View sessions"
          actionHref="/portal/sessions"
        />
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <Card className="flex flex-col items-center p-8">
              <ProgressRing value={assessment.total_score} max={40} size={120} stroke={8} />
              <p className="mt-4 font-display text-2xl font-bold text-[var(--voci-gold)]">Level {assessment.voice_level}</p>
              <p className="text-lg font-semibold">{VOICE_LEVEL_NAMES[assessment.voice_level]}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-bold uppercase text-[var(--voci-gold)]">Voice Levels ladder</p>
              <div className="mt-4 space-y-2">
                {levels.map((l) => (
                  <div key={l.level} className={`flex items-center gap-3 rounded-xl px-4 py-3 ${assessment.voice_level === l.level ? "bg-[var(--voci-gold)]/15" : "bg-[var(--voci-light-blue)]/50"}`}>
                    <span className="font-bold">L{l.level}</span>
                    <span className="flex-1">{l.name}</span>
                    {assessment.voice_level === l.level && <Badge variant="gold">Current</Badge>}
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {criteria.map(({ key, label }) => {
              const score = assessment[key];
              return (
                <Card key={key} className="p-5">
                  <p className="text-sm font-medium">{label}</p>
                  <div className="mt-3 h-2 rounded-full bg-[var(--voci-light-blue)]">
                    <div className="h-full rounded-full bg-[var(--voci-gold)]" style={{ width: `${(score / 5) * 100}%` }} />
                  </div>
                  <p className="mt-1 text-sm font-bold">{score}/5</p>
                </Card>
              );
            })}
          </div>
          {assessment.next_steps && (
            <Card className="mt-6 p-6">
              <p className="text-xs font-bold uppercase text-[var(--voci-gold)]">Recommended next steps</p>
              <p className="mt-3 text-sm">{assessment.next_steps}</p>
            </Card>
          )}
          <Card className="mt-6 p-6">
            <p className="text-xs font-bold uppercase text-[var(--voci-blue)]">Assessment history</p>
            {scoreTrend !== null && (
              <p className="mt-2 text-sm text-[var(--voci-muted)]">
                Trend since last assessment: {scoreTrend >= 0 ? "+" : ""}{scoreTrend} points
              </p>
            )}
            <ul className="mt-4 space-y-2">
              {assessments.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[var(--voci-light-blue)]/50 px-4 py-2 text-sm">
                  <span>{formatDate(a.created_at)}</span>
                  <span className="font-semibold">Level {a.voice_level} · {a.total_score}/40</span>
                </li>
              ))}
            </ul>
          </Card>
        </>
      )}
    </div>
  );
}
