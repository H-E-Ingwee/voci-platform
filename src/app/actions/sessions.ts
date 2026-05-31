"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { isStaff } from "@/lib/types";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { logAudit } from "@/lib/data/audit";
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

  if (!row.title || !row.starts_at) return { error: "Title and start time are required." };

  if (isDemoMode) {
    demoStore.sessions.push({
      id: crypto.randomUUID(),
      ...row,
      session_type: row.session_type,
      meet_url: row.meet_url || undefined,
      content_capture_owner: row.content_capture_owner || undefined,
    });
    revalidatePath("/admin/sessions");
    revalidatePath("/portal/sessions");
    revalidatePath("/admin/attendance");
    revalidatePath("/admin/impact");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("sessions").insert(row);
  if (error) return { error: error.message };
  await logAudit(profile.id, "create", "session", undefined, { title: row.title });
  revalidatePath("/admin/sessions");
  revalidatePath("/portal/sessions");
  revalidatePath("/admin/attendance");
  revalidatePath("/admin/impact");
  return { success: true };
}
