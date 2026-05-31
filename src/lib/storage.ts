"use server";

import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import { isDemoMode } from "@/lib/config";

export async function uploadPublicFile(
  bucket: string,
  path: string,
  file: File
): Promise<{ url?: string; error?: string }> {
  if (isDemoMode || !hasAdminClient()) {
    return { error: "File upload requires Supabase Storage in production mode." };
  }

  const admin = createAdminClient();
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await admin.storage.from(bucket).upload(path, buffer, {
    contentType: file.type,
    upsert: true,
  });

  if (error) return { error: error.message };

  const { data } = admin.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl };
}
