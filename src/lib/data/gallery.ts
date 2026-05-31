import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import type { GalleryItem } from "@/lib/content/gallery-data";
import { GALLERY_ITEMS } from "@/lib/content/gallery-data";

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (isDemoMode) {
    return demoStore.galleryItems.length > 0 ? demoStore.galleryItems : GALLERY_ITEMS;
  }
  const supabase = await createClient();
  const { data } = await supabase.from("gallery_items").select("*").order("session_date", { ascending: false });
  return (data ?? []).map(mapGalleryRow);
}

export async function getAdminGalleryItems(): Promise<GalleryItem[]> {
  if (isDemoMode) return demoStore.galleryItems.length > 0 ? demoStore.galleryItems : [...GALLERY_ITEMS];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data } = await admin.from("gallery_items").select("*").order("session_date", { ascending: false });
  return (data ?? []).map(mapGalleryRow);
}

function mapGalleryRow(row: Record<string, unknown>): GalleryItem {
  return {
    id: String(row.id),
    title: String(row.title),
    sessionDate: String(row.session_date ?? row.sessionDate ?? ""),
    pillar: row.pillar as GalleryItem["pillar"],
    caption: String(row.caption ?? ""),
    imageUrl: String(row.image_url ?? row.imageUrl ?? ""),
    featured: Boolean(row.featured),
    published: Boolean(row.published),
  };
}

export async function saveGalleryRecord(item: GalleryItem) {
  if (isDemoMode) {
    const { upsertGalleryItem } = await import("@/lib/demo-store");
    upsertGalleryItem(item);
    return { success: true as const };
  }
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const row = {
    id: item.id || undefined,
    title: item.title,
    session_date: item.sessionDate,
    pillar: item.pillar,
    caption: item.caption,
    image_url: item.imageUrl,
    featured: item.featured,
    published: item.published,
  };
  const { error } = item.id
    ? await admin.from("gallery_items").update(row).eq("id", item.id)
    : await admin.from("gallery_items").insert(row);
  if (error) return { error: error.message };
  return { success: true as const };
}

export async function removeGalleryRecord(id: string) {
  if (isDemoMode) {
    const { deleteGalleryItem } = await import("@/lib/demo-store");
    deleteGalleryItem(id);
    return { success: true as const };
  }
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const admin = createAdminClient();
  const { error } = await admin.from("gallery_items").delete().eq("id", id);
  if (error) return { error: error.message };
  return { success: true as const };
}
