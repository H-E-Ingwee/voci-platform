"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { isStaff } from "@/lib/types";

const COHORT_ID = "b0000000-0000-4000-8000-000000000001";

export async function createSessionAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  if (isDemoMode) {
    demoStore.sessions.push({
      id: crypto.randomUUID(),
      cohort_id: COHORT_ID,
      title: String(formData.get("title")),
      description: String(formData.get("description") || ""),
      pillar: String(formData.get("pillar") || ""),
      session_type: (formData.get("session_type") as "primary") || "primary",
      starts_at: String(formData.get("starts_at")),
      meet_url: String(formData.get("meet_url") || ""),
      content_capture_owner: String(formData.get("content_capture_owner") || "") || undefined,
    });
    return { success: true };
  }
  return { error: "Configure Supabase." };
}
