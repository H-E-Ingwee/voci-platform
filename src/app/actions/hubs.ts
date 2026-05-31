"use server";

import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { revalidateHubPaths } from "@/lib/hub-paths";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { uploadPublicFile } from "@/lib/storage";

export async function createHubPostAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const hubId = String(formData.get("hub_id"));
  const hubSlug = String(formData.get("hub_slug") || "");
  const title = String(formData.get("title") || "");
  let body = String(formData.get("body") || "").trim();
  const file = formData.get("image") as File | null;

  let image_url: string | undefined;
  if (file && file.size > 0) {
    if (isDemoMode) {
      const buffer = Buffer.from(await file.arrayBuffer());
      image_url = `data:${file.type};base64,${buffer.toString("base64")}`;
    } else {
      const path = `hub-posts/${profile.id}/${Date.now()}-${file.name.replace(/\s+/g, "-")}`;
      const uploaded = await uploadPublicFile("gallery", path, file);
      if ("error" in uploaded && uploaded.error) return { error: uploaded.error };
      image_url = uploaded.url;
    }
  }

  if (!body && !image_url) return { error: "Add a message or photo" };
  if (!body) body = "Shared a photo";

  if (isDemoMode) {
    demoStore.hubPosts.unshift({
      id: crypto.randomUUID(),
      hub_id: hubId,
      author_id: profile.id,
      author_name: profile.full_name,
      title: title || undefined,
      body,
      image_url,
      created_at: new Date().toISOString(),
      status: "active",
    });
    revalidateHubPaths(hubSlug);
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("hub_posts").insert({
    hub_id: hubId,
    author_id: profile.id,
    title: title || null,
    body,
    image_url: image_url ?? null,
  });
  if (error) return { error: error.message };
  revalidateHubPaths(hubSlug);
  if (hubSlug) revalidatePath(`/portal/hubs/${hubSlug}`);
  return { success: true };
}
