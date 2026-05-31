"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { logAudit } from "@/lib/data/audit";
import { COHORT_ID } from "@/lib/data/portal";

export async function createAnnouncementAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const title = String(formData.get("title"));
  const body = String(formData.get("body"));
  const cohortId = String(formData.get("cohort_id") || COHORT_ID);

  if (!title || !body) return { error: "Title and body required." };

  if (isDemoMode) {
    demoStore.announcements.unshift({
      id: crypto.randomUUID(),
      cohort_id: cohortId,
      title,
      body,
      published_at: new Date().toISOString(),
    });
    revalidatePath("/portal");
    revalidatePath("/portal/notifications");
    revalidatePath("/admin/announcements");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("announcements").insert({
    cohort_id: cohortId,
    title,
    body,
    author_id: profile.id,
  });
  if (error) return { error: error.message };
  await logAudit(profile.id, "create", "announcement", undefined, { title });
  revalidatePath("/portal");
  revalidatePath("/portal/notifications");
  revalidatePath("/admin/announcements");
  return { success: true };
}

export async function markNotificationReadAction(announcementId: string) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };
  if (isDemoMode) return { success: true };

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  await supabase.from("notification_reads").upsert({
    user_id: profile.id,
    announcement_id: announcementId,
  });
  revalidatePath("/portal/notifications");
  revalidatePath("/portal");
  return { success: true };
}
