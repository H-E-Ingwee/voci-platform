"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { isDemoMode } from "@/lib/config";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { COHORT_ID } from "@/lib/data/portal";

export async function createPeerGroupAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const name = String(formData.get("name"));
  const reading_challenge = String(formData.get("reading_challenge") || "");
  const cohortId = String(formData.get("cohort_id") || COHORT_ID);

  if (!name) return { error: "Group name required" };
  if (isDemoMode) return { success: true };
  if (!hasAdminClient()) return { error: "Supabase not configured." };

  const admin = createAdminClient();
  const { error } = await admin.from("peer_groups").insert({
    cohort_id: cohortId,
    name,
    reading_challenge: reading_challenge || null,
    leader_id: profile.id,
  });
  if (error) return { error: error.message };

  revalidatePath("/portal/peer-groups");
  revalidatePath("/admin/peer-groups");
  return { success: true };
}

export async function assignPeerGroupMemberAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const groupId = String(formData.get("group_id"));
  const userId = String(formData.get("user_id"));

  if (isDemoMode) return { success: true };
  if (!hasAdminClient()) return { error: "Supabase not configured." };

  const admin = createAdminClient();
  const { error } = await admin.from("peer_group_members").upsert({ group_id: groupId, user_id: userId });
  if (error) return { error: error.message };

  revalidatePath("/portal/peer-groups");
  revalidatePath("/admin/peer-groups");
  return { success: true };
}
