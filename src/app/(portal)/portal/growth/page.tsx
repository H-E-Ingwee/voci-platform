import { getCurrentProfile } from "@/lib/auth";
import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
import { formatDate } from "@/lib/utils";

const criteria = [
  "Session Attendance",
  "Assignment Completion",
  "Self-Awareness",
  "Communication Confidence",
  "Personal Brand Development",
  "Peer Group Engagement",
  "Leadership Initiative",
  "Community Impact",
];

export default async function GrowthPage() {
  const profile = await getCurrentProfile();
  const assessment = demoStore.voiceAssessments.find((a) => a.user_id === profile?.id);
  const scoreThresholds = [0, 15, 22, 29, 36, 41];
  const currentThreshold = assessment ? scoreThresholds[assessment.voice_level - 1] : 0;
  const nextThreshold = assessment ? scoreThresholds[assessment.voice_level] ?? 40 : 40;
  const progressPercent = assessment
    ? Math.round(((assessment.total_score - currentThreshold) / (nextThreshold - currentThreshold)) * 100)
    : 0;

  return (
    <div>
      <div className="rounded-[2rem] bg-[var(--voci-blue)]/5 p-8 shadow-lg">
        <h1 className="font-display text-4xl font-bold text-[var(--voci-dark-blue)]">My Growth</h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--voci-navy)]/75">
          VOCI Voice Levels™ — your confidential development map for confidence, impact, and stage presence.
        </p>
      </div>

      {!assessment ? (
        <Card className="mt-8 rounded-3xl border border-[var(--voci-gold)]/20 bg-white/95 p-6 shadow-sm">
          <p className="text-lg font-semibold">Growth assessment pending</p>
          <p className="mt-3 text-sm text-[var(--voci-navy)]/75">
            Your assigned coach will complete the first evaluation after your initial session cycle.
          </p>
        </Card>
      ) : (
        <>
          <Card className="mt-8 rounded-[2rem] border border-[var(--voci-gold)]/20 bg-white/95 p-8 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--voci-gold)]">Current level</p>
                <p className="mt-3 text-4xl font-bold text-[var(--voci-gold)]">
                  Level {assessment.voice_level}
                </p>
                <p className="text-lg font-semibold text-[var(--voci-dark-blue)]">
                  {VOICE_LEVEL_NAMES[assessment.voice_level]}
                </p>
              </div>
              <div className="rounded-3xl bg-[var(--voci-blue)]/5 px-5 py-4 text-sm text-[var(--voci-dark-blue)]">
                <p className="font-semibold">Total score</p>
                <p className="mt-2 text-3xl font-bold">{assessment.total_score} / 40</p>
                {assessment.next_assessment_date && (
                  <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Next assessment: {formatDate(assessment.next_assessment_date)}</p>
                )}
              </div>
            </div>

            <div className="mt-8 rounded-3xl bg-[var(--voci-navy)]/5 p-5">
              <div className="flex items-center justify-between text-sm text-[var(--voci-navy)]/80">
                <span>Progress toward next level</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-[var(--voci-gold)]" style={{ width: `${progressPercent}%` }} />
              </div>
              <p className="mt-3 text-sm text-[var(--voci-navy)]/70">
                You are {assessment.total_score}/{nextThreshold} points toward Level {Math.min(assessment.voice_level + 1, 5)}.
              </p>
            </div>
          </Card>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {criteria.map((label, i) => {
              const keys = [
                "session_attendance",
                "assignment_completion",
                "self_awareness",
                "communication_confidence",
                "personal_brand",
                "peer_engagement",
                "leadership_initiative",
                "community_impact",
              ] as const;
              const score = assessment[keys[i]];
              return (
                <Card key={label} className="rounded-3xl bg-white/95 p-5 shadow-sm">
                  <p className="text-sm font-medium text-[var(--voci-dark-blue)]">{label}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="flex-1 overflow-hidden rounded-full bg-[var(--voci-navy)]/10">
                      <div className="h-2 rounded-full bg-[var(--voci-gold)]" style={{ width: `${(score / 5) * 100}%` }} />
                    </div>
                    <span className="text-sm font-semibold text-[var(--voci-dark-blue)]">{score}/5</span>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {assessment.narrative && (
              <Card className="rounded-3xl bg-white/95 p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--voci-gold)]">Coach narrative</p>
                <p className="mt-3 text-sm text-[var(--voci-navy)]/80">{assessment.narrative}</p>
              </Card>
            )}
            {assessment.next_steps && (
              <Card className="rounded-3xl bg-white/95 p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[var(--voci-gold)]">Recommended next steps</p>
                <p className="mt-3 text-sm text-[var(--voci-navy)]/80 whitespace-pre-wrap">{assessment.next_steps}</p>
              </Card>
            )}
          </div>
        </>
      )}
    </div>
  );
}
