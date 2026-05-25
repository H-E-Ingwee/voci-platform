"use server";

import { createApplication } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/config";

export async function submitApplicationAction(formData: FormData) {
  const data = {
    cohort_id: "b0000000-0000-4000-8000-000000000001",
    full_name: String(formData.get("full_name")),
    email: String(formData.get("email")),
    phone: String(formData.get("phone")),
    date_of_birth: String(formData.get("date_of_birth") || "") || undefined,
    year_of_study: String(formData.get("year_of_study") || ""),
    course: String(formData.get("course") || ""),
    student_id: String(formData.get("student_id") || ""),
    gender: String(formData.get("gender") || ""),
    background: String(formData.get("background") || ""),
    why_voci: String(formData.get("why_voci") || ""),
    skill_goal: String(formData.get("skill_goal") || ""),
    sphere: String(formData.get("sphere") || ""),
    commitment_accepted: formData.get("commitment") === "on",
  };

  if (!data.full_name || !data.email || !data.commitment_accepted) {
    return { error: "Please complete required fields and accept the commitment." };
  }

  if (isDemoMode) {
    const app = createApplication(data);
    return { success: true, ref: app.ref_code };
  }

  return { error: "Configure Supabase or enable demo mode." };
}

export async function reviewApplicationAction(formData: FormData) {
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
      const { sendApplicationDecision } = await import("@/lib/email");
      await sendApplicationDecision(app.email, app.full_name, status, app.ref_code);
    }
    return { success: true };
  }
  return { error: "Configure Supabase." };
}
