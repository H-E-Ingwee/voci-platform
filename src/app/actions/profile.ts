"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth";
import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { uploadPublicFile } from "@/lib/storage";

export async function updateProfileAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not signed in" };

  const phone = String(formData.get("phone") || "") || null;
  const sphere = String(formData.get("sphere") || "") || null;
  let avatarUrl = profile.avatar_url ?? null;
  const avatarFile = formData.get("avatar") as File | null;

  if (avatarFile && avatarFile.size > 0) {
    const upload = await uploadPublicFile("avatars", `${profile.id}/${avatarFile.name}`, avatarFile);
    if (upload.url) avatarUrl = upload.url;
    else if (upload.error) return { error: upload.error };
  }

  if (isDemoMode) {
    const p = demoStore.profiles.get(profile.id);
    if (p) {
      p.phone = phone ?? undefined;
      p.sphere = sphere ?? undefined;
      if (avatarUrl) p.avatar_url = avatarUrl;
    }
    revalidatePath("/portal/profile");
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("profiles")
    .update({ phone, sphere, avatar_url: avatarUrl })
    .eq("id", profile.id);
  if (error) return { error: error.message };
  revalidatePath("/portal/profile");
  return { success: true };
}
