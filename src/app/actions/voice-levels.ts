"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { createVoiceAssessment } from "@/lib/demo-store";
import { isStaff, scoreToVoiceLevel } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import { COHORT_ID } from "@/lib/data/portal";

export async function createVoiceAssessmentAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) {
    return { error: "Unauthorized" };
  }

  const userId = String(formData.get("user_id"));
  const scores = {
    session_attendance: Number(formData.get("session_attendance")),
    assignment_completion: Number(formData.get("assignment_completion")),
    self_awareness: Number(formData.get("self_awareness")),
    communication_confidence: Number(formData.get("communication_confidence")),
    personal_brand: Number(formData.get("personal_brand")),
    peer_engagement: Number(formData.get("peer_engagement")),
    leadership_initiative: Number(formData.get("leadership_initiative")),
    community_impact: Number(formData.get("community_impact")),
  };

  const narrative = String(formData.get("narrative") || "");
  const nextSteps = String(formData.get("next_steps") || "");
  const nextDate = String(formData.get("next_assessment_date") || "");

  if (isDemoMode) {
    const assessment = createVoiceAssessment({
      user_id: userId,
      cohort_id: COHORT_ID,
      assessor_id: profile.id,
      ...scores,
      narrative,
      next_steps: nextSteps,
      next_assessment_date: nextDate || undefined,
    });
    return { success: true, level: assessment.voice_level, total: assessment.total_score };
  }

  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const supabase = await createClient();
  const { error } = await supabase.from("voice_assessments").insert({
    user_id: userId,
    cohort_id: COHORT_ID,
    assessor_id: profile.id,
    ...scores,
    total_score: total,
    voice_level: scoreToVoiceLevel(total),
    narrative,
    next_steps: nextSteps,
    next_assessment_date: nextDate || null,
  });
  if (error) return { error: error.message };
  return { success: true, level: scoreToVoiceLevel(total), total };
}
