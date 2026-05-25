"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";

export async function submitAssignmentAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const assignmentId = String(formData.get("assignment_id"));
  const content = String(formData.get("content") || "");
  const fileUrl = String(formData.get("file_url") || "");

  if (isDemoMode) {
    const existing = demoStore.submissions.find(
      (s) => s.assignment_id === assignmentId && s.user_id === profile.id
    );
    if (existing) {
      existing.content_text = content;
      existing.file_url = fileUrl || existing.file_url;
      existing.status = "submitted";
      existing.submitted_at = new Date().toISOString();
    } else {
      demoStore.submissions.push({
        id: crypto.randomUUID(),
        assignment_id: assignmentId,
        user_id: profile.id,
        status: "submitted",
        content_text: content,
        file_url: fileUrl || undefined,
        submitted_at: new Date().toISOString(),
      });
    }
    return { success: true };
  }
  return { error: "Configure Supabase." };
}

export async function gradeSubmissionAction(formData: FormData) {
  const id = String(formData.get("id"));
  const grade = parseFloat(String(formData.get("grade")));
  const feedback = String(formData.get("feedback") || "");

  if (isDemoMode) {
    const sub = demoStore.submissions.find((s) => s.id === id);
    if (sub) {
      sub.grade = grade;
      sub.feedback = feedback;
      sub.status = "graded";
      sub.graded_at = new Date().toISOString();
    }
    return { success: true };
  }
  return { error: "Configure Supabase." };
}
