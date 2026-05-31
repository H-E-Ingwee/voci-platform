"use server";

import { createApplication } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/config";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { getCurrentProfile } from "@/lib/auth";
import { generateRef } from "@/lib/utils";
import { sendApplicationDecision, sendStaffAlert } from "@/lib/email";
import { logAudit } from "@/lib/data/audit";
import { revalidatePath } from "next/cache";
import { COHORT_ID } from "@/lib/data/portal";
import { isStaff } from "@/lib/types";

export async function submitApplicationAction(formData: FormData) {
  const data = {
    cohort_id: COHORT_ID,
    full_name: String(formData.get("full_name")),
    email: String(formData.get("email")),
    phone: String(formData.get("phone")),
    date_of_birth: String(formData.get("date_of_birth") || "") || undefined,
    year_of_study: String(formData.get("year_of_study") || formData.get("occupation") || ""),
    course: String(formData.get("course") || formData.get("organisation") || ""),
    student_id: String(formData.get("student_id") || formData.get("location") || ""),
    gender: String(formData.get("gender") || ""),
    background: [
      String(formData.get("background") || ""),
      formData.get("referrer") ? `Referrer: ${formData.get("referrer")}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    why_voci: String(formData.get("why_voci") || ""),
    skill_goal: [String(formData.get("skill_goal") || ""), String(formData.get("availability") || "")]
      .filter(Boolean)
      .join(" | "),
    sphere: String(formData.get("sphere") || ""),
    commitment_accepted: formData.get("commitment") === "on" || formData.get("commitment") === "true",
  };

  if (!data.full_name || !data.email || !data.commitment_accepted) {
    return { error: "Please complete required fields and accept the commitment." };
  }

  if (isDemoMode) {
    const app = createApplication(data);
    return { success: true, ref: app.ref_code };
  }

  const supabase = await createClient();
  const ref_code = generateRef("VOCI/MEM/APP");
  const { error } = await supabase.from("applications").insert({ ...data, ref_code });
  if (error) return { error: error.message };
  await sendStaffAlert("New application", `${data.full_name} (${data.email}) submitted application ${ref_code}.`);
  return { success: true, ref: ref_code };
}

export async function reviewApplicationAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as "approved" | "declined" | "waitlisted";
  const notes = String(formData.get("notes") || "");

  if (isDemoMode) {
    const { demoStore } = await import("@/lib/demo-store");
    const app = demoStore.applications.find((a) => a.id === id);
    if (app) {
      app.status = status;
      app.review_notes = notes;
      app.reviewed_at = new Date().toISOString();
      await sendApplicationDecision(app.email, app.full_name, status, app.ref_code);
    }
    revalidatePath("/admin/applications");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { data: app } = await admin.from("applications").select("*").eq("id", id).single();
  if (!app) return { error: "Application not found." };

  const statusChanged = app.status !== status;

  const { error: updateError } = await admin
    .from("applications")
    .update({
      status,
      review_notes: notes,
      reviewed_at: new Date().toISOString(),
      reviewed_by: profile.id,
    })
    .eq("id", id);
  if (updateError) return { error: updateError.message };

  if (statusChanged && status === "approved") {
    const { data: invite, error: inviteErr } = await admin.auth.admin.inviteUserByEmail(app.email, {
      data: { full_name: app.full_name, role: "member" },
    });
    if (inviteErr) {
      return { error: `Application updated but invite failed: ${inviteErr.message}` };
    }
    if (invite?.user) {
      const { error: profileError } = await admin.from("profiles").upsert({
        id: invite.user.id,
        email: app.email,
        full_name: app.full_name,
        role: "member",
        sphere: app.sphere,
        phone: app.phone,
      });
      if (profileError) return { error: profileError.message };
      if (app.cohort_id) {
        const { error: memberError } = await admin.from("memberships").upsert({
          user_id: invite.user.id,
          cohort_id: app.cohort_id,
          status: "active",
        });
        if (memberError) return { error: memberError.message };
      }
    }
  }

  if (statusChanged) {
    await sendApplicationDecision(app.email, app.full_name, status, app.ref_code);
  }
  await logAudit(profile.id, "review", "application", id, { status });
  revalidatePath("/admin/applications");
  return { success: true };
}
