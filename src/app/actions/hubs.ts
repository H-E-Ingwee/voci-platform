"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";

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
    revalidatePath(`/portal/hubs`);
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("hub_posts").insert({
    hub_id: hubId,
    author_id: profile.id,
    title: title || null,
    body,
  });
  if (error) return { error: error.message };
  revalidatePath("/portal/hubs");
  revalidatePath("/admin/hubs");
  revalidatePath("/admin/impact");
  return { success: true };
}
