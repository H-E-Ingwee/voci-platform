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

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">My Growth</h1>
      <p className="mt-2 text-sm text-[var(--voci-navy)]/70">
        VOCI Voice Levels™ — confidential map of your development journey.
      </p>

      {!assessment ? (
        <Card className="mt-8">
          <p>Your coordinator will complete your first assessment after 4–6 weeks of engagement.</p>
        </Card>
      ) : (
        <>
          <Card className="mt-8 border-t-4 border-t-[var(--voci-gold)]">
            <p className="text-sm text-[var(--voci-navy)]/70">Current level</p>
            <p className="font-display text-3xl font-bold text-[var(--voci-gold)]">
              Level {assessment.voice_level} — {VOICE_LEVEL_NAMES[assessment.voice_level]}
            </p>
            <p className="mt-2 text-lg font-semibold">Total score: {assessment.total_score} / 40</p>
            {assessment.next_assessment_date && (
              <p className="mt-2 text-sm">Next assessment: {formatDate(assessment.next_assessment_date)}</p>
            )}
          </Card>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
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
                <Card key={label}>
                  <p className="text-sm font-medium">{label}</p>
                  <div className="mt-2 flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className={`h-2 flex-1 rounded ${n <= score ? "bg-[var(--voci-gold)]" : "bg-[var(--voci-navy)]/10"}`}
                      />
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>

          {assessment.narrative && (
            <Card className="mt-6">
              <p className="text-sm font-semibold">Coach narrative</p>
              <p className="mt-2 text-sm">{assessment.narrative}</p>
            </Card>
          )}
          {assessment.next_steps && (
            <Card className="mt-4">
              <p className="text-sm font-semibold">Recommended next steps</p>
              <p className="mt-2 text-sm whitespace-pre-wrap">{assessment.next_steps}</p>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
