"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { isStaff } from "@/lib/types";
import { createClient } from "@/lib/supabase/server";
import { COHORT_ID } from "@/lib/data/portal";

export async function createSessionAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const row = {
    cohort_id: COHORT_ID,
    title: String(formData.get("title")),
    description: String(formData.get("description") || ""),
    pillar: String(formData.get("pillar") || ""),
    session_type: (formData.get("session_type") as "primary") || "primary",
    starts_at: String(formData.get("starts_at")),
    meet_url: String(formData.get("meet_url") || "") || null,
    content_capture_owner: String(formData.get("content_capture_owner") || "") || null,
  };

  if (isDemoMode) {
    demoStore.sessions.push({
      id: crypto.randomUUID(),
      ...row,
      session_type: row.session_type,
      meet_url: row.meet_url || undefined,
      content_capture_owner: row.content_capture_owner || undefined,
    });
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("sessions").insert(row);
  if (error) return { error: error.message };
  return { success: true };
}
