"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { isStaff } from "@/lib/types";
import { logAudit } from "@/lib/data/audit";
import { COHORT_ID } from "@/lib/data/portal";

export async function createAssignmentAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const row = {
    cohort_id: String(formData.get("cohort_id") || COHORT_ID),
    title: String(formData.get("title")),
    description: String(formData.get("description") || ""),
    due_at: String(formData.get("due_at") || "") || null,
  };

  if (!row.title) return { error: "Title is required." };

  if (isDemoMode) {
    demoStore.assignments.push({
      id: crypto.randomUUID(),
      ...row,
      due_at: row.due_at || undefined,
    });
    revalidatePath("/admin/assignments");
    revalidatePath("/portal/assignments");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("assignments").insert(row);
  if (error) return { error: error.message };
  await logAudit(profile.id, "create", "assignment", undefined, { title: row.title });
  revalidatePath("/admin/assignments");
  revalidatePath("/portal/assignments");
  return { success: true };
}

export async function updateMessageStatusAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const table = String(formData.get("table")) as "contact_messages" | "partner_inquiries";
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));

  if (!["contact_messages", "partner_inquiries"].includes(table)) {
    return { error: "Invalid table." };
  }

  if (isDemoMode) {
    revalidatePath("/admin/messages");
    return { success: true };
  }

  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from(table).update({ status }).eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/messages");
  return { success: true };
}
