"use server";

import { upsertGalleryItem, deleteGalleryItem } from "@/lib/demo-store";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
import { isDemoMode } from "@/lib/config";
import { revalidatePath } from "next/cache";

export async function saveGalleryItemAction(formData: FormData) {
  if (!isDemoMode) return { error: "Configure Supabase or enable demo mode." };

  const id = String(formData.get("id") || crypto.randomUUID());
  const item: GalleryItem = {
    id,
    title: String(formData.get("title")),
    sessionDate: String(formData.get("sessionDate")),
    pillar: String(formData.get("pillar")) as GalleryPillar,
    caption: String(formData.get("caption") || ""),
    imageUrl: String(formData.get("imageUrl")),
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };

  if (!item.title || !item.imageUrl) return { error: "Title and image URL required." };

  upsertGalleryItem(item);
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { success: true };
}

export async function deleteGalleryItemAction(formData: FormData) {
  if (!isDemoMode) return { error: "Configure Supabase or enable demo mode." };
  deleteGalleryItem(String(formData.get("id")));
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
  return { success: true };
}
