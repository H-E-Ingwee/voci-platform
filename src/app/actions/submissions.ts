"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { uploadPublicFile } from "@/lib/storage";
import { isStaff } from "@/lib/types";
import { sendGradeNotification } from "@/lib/email";
import { logAudit } from "@/lib/data/audit";
import { getAssignments } from "@/lib/data/portal";

export async function submitAssignmentAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const assignmentId = String(formData.get("assignment_id"));
  const content = String(formData.get("content") || "");
  let fileUrl = String(formData.get("file_url") || "") || undefined;
  const file = formData.get("file") as File | null;

  if (file && file.size > 0) {
    const upload = await uploadPublicFile("submissions", `${profile.id}/${assignmentId}/${file.name}`, file);
    if (upload.url) fileUrl = upload.url;
    else if (upload.error && !fileUrl) return { error: upload.error };
  }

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
        file_url: fileUrl,
        submitted_at: new Date().toISOString(),
      });
    }
    revalidatePath("/portal/assignments");
    revalidatePath("/admin/assignments");
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("submissions").upsert(
    {
      assignment_id: assignmentId,
      user_id: profile.id,
      content_text: content,
      file_url: fileUrl,
      status: "submitted",
      submitted_at: new Date().toISOString(),
    },
    { onConflict: "assignment_id,user_id" }
  );
  if (error) return { error: error.message };
  revalidatePath("/portal/assignments");
  revalidatePath("/admin/assignments");
  return { success: true };
}

export async function gradeSubmissionAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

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
    revalidatePath("/admin/assignments");
    revalidatePath("/portal/assignments");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();

  const { data: submission } = await admin
    .from("submissions")
    .select("*, profiles(full_name, email)")
    .eq("id", id)
    .single();

  const { error } = await admin
    .from("submissions")
    .update({
      grade,
      feedback,
      status: "graded",
      graded_at: new Date().toISOString(),
      graded_by: profile.id,
    })
    .eq("id", id);
  if (error) return { error: error.message };

  if (submission) {
    const assignments = await getAssignments();
    const assignmentTitle =
      assignments.find((a) => a.id === submission.assignment_id)?.title ?? "Assignment";
    const memberProfile = submission.profiles as { full_name?: string; email?: string } | null;
    if (memberProfile?.email) {
      await sendGradeNotification(
        memberProfile.email,
        memberProfile.full_name ?? "Member",
        assignmentTitle,
        grade,
        feedback
      );
    }
  }

  await logAudit(profile.id, "grade", "submission", id, { grade });
  revalidatePath("/admin/assignments");
  revalidatePath("/portal/assignments");
  return { success: true };
}
