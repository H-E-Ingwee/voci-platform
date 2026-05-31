"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { isStaff } from "@/lib/types";
import { logAudit } from "@/lib/data/audit";

export async function addHubCommentAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const postId = String(formData.get("post_id"));
  const body = String(formData.get("body"));
  if (!body) return { error: "Comment required" };
  if (isDemoMode) return { success: true };

  const supabase = await createClient();
  const { error } = await supabase.from("hub_post_comments").insert({
    post_id: postId,
    author_id: profile.id,
    body,
  });
  if (error) return { error: error.message };
  revalidatePath("/portal/hubs");
  return { success: true };
}

export async function toggleHubReactionAction(postId: string) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };
  if (isDemoMode) return { success: true };

  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("hub_post_reactions")
    .select("post_id")
    .eq("post_id", postId)
    .eq("user_id", profile.id)
    .maybeSingle();

  if (existing) {
    await supabase.from("hub_post_reactions").delete().eq("post_id", postId).eq("user_id", profile.id);
  } else {
    await supabase.from("hub_post_reactions").insert({ post_id: postId, user_id: profile.id, reaction: "like" });
  }
  revalidatePath("/portal/hubs");
  return { success: true };
}

export async function deleteHubPostAction(postId: string) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };
  if (isDemoMode) return { success: true };

  const client = isStaff(profile.role) && hasAdminClient() ? createAdminClient() : await createClient();
  let q = client.from("hub_posts").delete().eq("id", postId);
  if (!isStaff(profile.role)) q = q.eq("author_id", profile.id);
  const { error } = await q;
  if (error) return { error: error.message };
  if (isStaff(profile.role)) {
    await logAudit(profile.id, "delete", "hub_post", postId);
  }
  revalidatePath("/portal/hubs");
  revalidatePath("/admin/hubs");
  return { success: true };
}

export async function moderateHubPostAction(postId: string, action: "pin" | "unpin" | "hide" | "flag" | "restore") {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };
  if (isDemoMode) return { success: true };
  if (!hasAdminClient()) return { error: "Supabase not configured." };

  const updates: Record<string, unknown> = {};
  if (action === "pin") updates.pinned = true;
  if (action === "unpin") updates.pinned = false;
  if (action === "hide") updates.status = "hidden";
  if (action === "flag") updates.status = "flagged";
  if (action === "restore") updates.status = "active";

  const admin = createAdminClient();
  const { error } = await admin.from("hub_posts").update(updates).eq("id", postId);
  if (error) return { error: error.message };
  await logAudit(profile.id, action, "hub_post", postId);
  revalidatePath("/portal/hubs");
  revalidatePath("/admin/hubs");
  return { success: true };
}
