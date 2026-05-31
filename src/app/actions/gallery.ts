"use server";

import { revalidatePath } from "next/cache";
import { saveGalleryRecord, removeGalleryRecord } from "@/lib/data/gallery";
import { uploadPublicFile } from "@/lib/storage";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
import { logAudit } from "@/lib/data/audit";

export async function saveGalleryItemAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const id = String(formData.get("id") || crypto.randomUUID());
  let imageUrl = String(formData.get("imageUrl") || "");
  const imageFile = formData.get("image_file") as File | null;

  if (imageFile && imageFile.size > 0) {
    const upload = await uploadPublicFile("gallery", `${id}/${imageFile.name}`, imageFile);
    if (upload.url) imageUrl = upload.url;
    else if (upload.error && !imageUrl) return { error: upload.error };
  }

  const item: GalleryItem = {
    id,
    title: String(formData.get("title")),
    sessionDate: String(formData.get("sessionDate")),
    pillar: String(formData.get("pillar")) as GalleryPillar,
    caption: String(formData.get("caption") || ""),
    imageUrl,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };

  if (!item.title || !item.imageUrl) return { error: "Title and image required." };

  const res = await saveGalleryRecord(item);
  if (res.error) return res;
  await logAudit(profile.id, "save", "gallery_item", id);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { success: true };
}

export async function deleteGalleryItemAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };
  const id = String(formData.get("id"));
  const res = await removeGalleryRecord(id);
  if (res.error) return res;
  await logAudit(profile.id, "delete", "gallery_item", id);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { success: true };
}
