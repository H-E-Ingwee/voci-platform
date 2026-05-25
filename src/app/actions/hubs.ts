"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";

export async function createHubPostAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const hubId = String(formData.get("hub_id"));
  const title = String(formData.get("title") || "");
  const body = String(formData.get("body"));

  if (!body) return { error: "Post body required" };

  if (isDemoMode) {
    demoStore.hubPosts.unshift({
      id: crypto.randomUUID(),
      hub_id: hubId,
      author_id: profile.id,
      author_name: profile.full_name,
      title: title || undefined,
      body,
      created_at: new Date().toISOString(),
    });
    return { success: true };
  }
  return { error: "Configure Supabase." };
}
