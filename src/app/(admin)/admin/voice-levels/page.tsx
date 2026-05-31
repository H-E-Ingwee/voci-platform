import { getMembers, getVoiceAssessments } from "@/lib/data/portal";
import { Card } from "@/components/ui/card";
import { VOICE_LEVEL_NAMES } from "@/lib/types";
import { VoiceAssessmentForm } from "@/components/admin/voice-assessment-form";

export default async function AdminVoiceLevelsPage() {
  const [members, assessments] = await Promise.all([
    getMembers().then((m) => m.filter((p) => p.role === "member")),
    getVoiceAssessments(),
  ]);

  const memberMap = new Map(members.map((m) => [m.id, m]));

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">VOCI Voice Levels™</h1>
      <p className="mt-2 opacity-80">Confidential assessments · Reassess every 4–6 weeks</p>

      <VoiceAssessmentForm members={members.map((m) => ({ id: m.id, name: m.full_name }))} />

      <h2 className="mt-10 font-display text-xl font-bold">Recent assessments</h2>
      <div className="mt-4 space-y-3">
        {assessments.length === 0 ? (
          <p className="opacity-70">No assessments recorded yet.</p>
        ) : (
          assessments.map((a) => {
            const user = memberMap.get(a.user_id);
            return (
              <Card key={a.id} className="bg-white text-[var(--voci-navy)]">
                <p className="font-semibold">{user?.full_name ?? "Member"}</p>
                <p className="text-sm">
                  Level {a.voice_level} — {VOICE_LEVEL_NAMES[a.voice_level]} · Score {a.total_score}/40
                </p>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
