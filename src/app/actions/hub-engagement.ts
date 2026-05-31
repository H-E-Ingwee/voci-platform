"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { revalidateHubPaths } from "@/lib/hub-paths";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { isStaff } from "@/lib/types";
import { logAudit } from "@/lib/data/audit";

export async function addHubCommentAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const postId = String(formData.get("post_id"));
  const hubSlug = String(formData.get("hub_slug") || "");
  const body = String(formData.get("body")).trim();
  if (!body) return { error: "Comment required" };

  if (isDemoMode) {
    demoStore.hubComments.push({
      id: crypto.randomUUID(),
      post_id: postId,
      author_id: profile.id,
      author_name: profile.full_name,
      body,
      created_at: new Date().toISOString(),
    });
    revalidateHubPaths(hubSlug);
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("hub_post_comments").insert({
    post_id: postId,
    author_id: profile.id,
    body,
  });
  if (error) return { error: error.message };
  revalidateHubPaths(hubSlug);
  return { success: true };
}

export async function toggleHubReactionAction(postId: string, hubSlug?: string) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  if (isDemoMode) {
    const idx = demoStore.hubReactions.findIndex((r) => r.post_id === postId && r.user_id === profile.id);
    if (idx >= 0) demoStore.hubReactions.splice(idx, 1);
    else demoStore.hubReactions.push({ post_id: postId, user_id: profile.id, reaction: "like" });
    revalidateHubPaths(hubSlug);
    return { success: true };
  }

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
  revalidateHubPaths(hubSlug);
  return { success: true };
}

export async function deleteHubPostAction(postId: string, hubSlug?: string) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  if (isDemoMode) {
    const post = demoStore.hubPosts.find((p) => p.id === postId);
    if (!post) return { error: "Post not found" };
    if (post.author_id !== profile.id && !isStaff(profile.role)) return { error: "Unauthorized" };
    demoStore.hubPosts = demoStore.hubPosts.filter((p) => p.id !== postId);
    demoStore.hubComments = demoStore.hubComments.filter((c) => c.post_id !== postId);
    demoStore.hubReactions = demoStore.hubReactions.filter((r) => r.post_id !== postId);
    revalidateHubPaths(hubSlug);
    return { success: true };
  }

  const client = isStaff(profile.role) && hasAdminClient() ? createAdminClient() : await createClient();
  let q = client.from("hub_posts").delete().eq("id", postId);
  if (!isStaff(profile.role)) q = q.eq("author_id", profile.id);
  const { error } = await q;
  if (error) return { error: error.message };
  if (isStaff(profile.role)) {
    await logAudit(profile.id, "delete", "hub_post", postId);
  }
  revalidateHubPaths(hubSlug);
  return { success: true };
}

export async function moderateHubPostAction(postId: string, action: "pin" | "unpin" | "hide" | "flag" | "restore") {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };
  if (isDemoMode) {
    const post = demoStore.hubPosts.find((p) => p.id === postId);
    if (!post) return { error: "Post not found" };
    if (action === "pin") post.pinned = true;
    if (action === "unpin") post.pinned = false;
    if (action === "hide") post.status = "hidden";
    if (action === "flag") post.status = "flagged";
    if (action === "restore") post.status = "active";
    revalidateHubPaths();
    return { success: true };
  }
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
  revalidateHubPaths();
  return { success: true };
}
