"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { isDemoMode } from "@/lib/config";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { COHORT_ID } from "@/lib/data/portal";
import { uploadPublicFile } from "@/lib/storage";
import { logAudit } from "@/lib/data/audit";

export async function createResourceAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const title = String(formData.get("title"));
  const pillar = String(formData.get("pillar") || "");
  const resource_type = String(formData.get("resource_type") || "Guide");
  const url = String(formData.get("url") || "");
  const description = String(formData.get("description") || "");
  const audience = String(formData.get("audience") || "members");
  const cohortId = String(formData.get("cohort_id") || COHORT_ID);
  const file = formData.get("file") as File | null;

  if (!title) return { error: "Title required" };
  if (isDemoMode) return { success: true };

  if (!hasAdminClient()) return { error: "Supabase not configured." };

  let file_path: string | null = null;
  if (file && file.size > 0) {
    const ext = file.name.split(".").pop() ?? "bin";
    const path = `resources/${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;
    const uploaded = await uploadPublicFile("gallery", path, file);
    if ("error" in uploaded) return { error: uploaded.error };
    file_path = uploaded.url ?? null;
  }

  const admin = createAdminClient();
  const { error } = await admin.from("resources").insert({
    cohort_id: cohortId,
    title,
    pillar: pillar || null,
    resource_type,
    url: url || null,
    file_path,
    description: description || null,
    published: true,
    audience: audience === "public" ? "public" : "members",
  });
  if (error) return { error: error.message };

  await logAudit(profile.id, "create", "resource", undefined, { title, audience });
  revalidatePath("/portal/resources");
  revalidatePath("/admin/resources");
  revalidatePath("/resources");
  return { success: true };
}

export async function deleteResourceAction(id: string) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };
  if (isDemoMode) return { success: true };
  if (!hasAdminClient()) return { error: "Supabase not configured." };

  const admin = createAdminClient();
  const { error } = await admin.from("resources").delete().eq("id", id);
  if (error) return { error: error.message };
  await logAudit(profile.id, "delete", "resource", id);
  revalidatePath("/portal/resources");
  revalidatePath("/admin/resources");
  revalidatePath("/resources");
  return { success: true };
}
