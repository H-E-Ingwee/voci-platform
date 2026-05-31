import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { PageHeader } from "@/components/ui/page-header";
import { Card } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { Badge } from "@/components/ui/badge";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const levels = [
  { level: 1, name: "Seed", min: 0 },
  { level: 2, name: "Sprout", min: 15 },
  { level: 3, name: "Voice", min: 22 },
  { level: 4, name: "Influence", min: 29 },
  { level: 5, name: "Catalyst", min: 36 },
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
  const assessment = demoStore.voiceAssessments.find((a) => a.user_id === profile?.id);

  return (
    <div>
      <PageHeader
        title="My Growth"
        description="VOCI Voice Levels™ — confidential development map for confidence, impact, and stage presence."
      />

      {!assessment ? (
        <Card className="rounded-2xl p-8 text-center">
          <p className="text-lg font-semibold">Growth assessment pending</p>
          <p className="mt-2 text-sm text-[var(--voci-muted)]">
            Your assigned coach will complete the first evaluation after your initial session cycle.
          </p>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <Card className="flex flex-col items-center p-8">
              <ProgressRing value={assessment.total_score} max={40} size={120} stroke={8} />
              <p className="mt-4 font-display text-2xl font-bold text-[var(--voci-gold)]">
                Level {assessment.voice_level}
              </p>
              <p className="text-lg font-semibold">{VOICE_LEVEL_NAMES[assessment.voice_level]}</p>
              {assessment.next_assessment_date && (
                <p className="mt-2 text-sm text-[var(--voci-muted)]">
                  Next assessment: {formatDate(assessment.next_assessment_date)}
                </p>
              )}
            </Card>

            <Card className="p-6">
              <p className="text-sm font-bold uppercase text-[var(--voci-gold)]">Voice Levels ladder</p>
              <div className="mt-4 space-y-2">
                {levels.map((l) => (
                  <div
                    key={l.level}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                      assessment.voice_level === l.level
                        ? "bg-[var(--voci-gold)]/15 border border-[var(--voci-gold)]/40"
                        : "bg-[var(--voci-light-blue)]/50"
                    }`}
                  >
                    <span className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">L{l.level}</span>
                    <span className="flex-1 font-semibold">{l.name}</span>
                    {assessment.voice_level === l.level && <Badge variant="gold">Current</Badge>}
                    {assessment.voice_level > l.level && <Badge variant="success">Achieved</Badge>}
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
                  <div className="mt-3 flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--voci-light-blue)]">
                      <div className="h-full rounded-full bg-[var(--voci-gold)]" style={{ width: `${(score / 5) * 100}%` }} />
                    </div>
                    <span className="text-sm font-bold">{score}/5</span>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {assessment.narrative && (
              <Card className="p-6">
                <p className="text-xs font-bold uppercase text-[var(--voci-gold)]">Coach narrative</p>
                <p className="mt-3 text-sm text-[var(--voci-muted)]">{assessment.narrative}</p>
              </Card>
            )}
            {assessment.next_steps && (
              <Card className="p-6">
                <p className="text-xs font-bold uppercase text-[var(--voci-gold)]">Recommended next steps</p>
                <p className="mt-3 whitespace-pre-wrap text-sm text-[var(--voci-muted)]">{assessment.next_steps}</p>
              </Card>
            )}
          </div>

          <Card className="mt-6 p-6">
            <p className="text-xs font-bold uppercase text-[var(--voci-blue)]">Assessment history</p>
            <div className="mt-4 border-l-2 border-[var(--voci-border)] pl-4">
              <p className="text-sm font-semibold">{formatDate(assessment.created_at)}</p>
              <p className="text-sm text-[var(--voci-muted)]">
                Level {assessment.voice_level} — {assessment.total_score}/40 points
              </p>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
