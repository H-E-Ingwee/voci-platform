import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import type { GalleryItem } from "@/lib/content/gallery-data";
import { getUnifiedGalleryItems } from "@/lib/data/gallery-unified";

function mapGalleryRow(row: Record<string, unknown>): GalleryItem {
  return {
    id: String(row.id),
    title: String(row.title),
    sessionDate: String(row.session_date ?? row.sessionDate ?? "").slice(0, 10),
    pillar: row.pillar as GalleryItem["pillar"],
    caption: String(row.caption ?? ""),
    imageUrl: String(row.image_url ?? row.imageUrl ?? ""),
    featured: Boolean(row.featured),
    published: Boolean(row.published),
  };
}

/** Public gallery: published CMS items plus all hub/storage uploads. */
export async function getGalleryItems(): Promise<GalleryItem[]> {
  return getUnifiedGalleryItems({ publishedOnly: true });
}

/** Admin gallery: everything (published + drafts + hub + storage). */
export async function getAdminGalleryItems(): Promise<GalleryItem[]> {
  if (isDemoMode) {
    return demoStore.galleryItems.length > 0 ? demoStore.galleryItems : [];
  }
  return getUnifiedGalleryItems({ publishedOnly: false });
}

export async function saveGalleryRecord(item: GalleryItem) {
  if (isDemoMode) {
    const { upsertGalleryItem } = await import("@/lib/demo-store");
    upsertGalleryItem(item);
    return { success: true as const };
  }
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const client = createAdminClient();
  const row = {
    id: item.id && /^[0-9a-f-]{36}$/i.test(item.id) ? item.id : undefined,
    title: item.title,
    session_date: item.sessionDate,
    pillar: item.pillar,
    caption: item.caption,
    image_url: item.imageUrl,
    featured: item.featured,
    published: item.published,
  };
  const { data, error } = row.id
    ? await client.from("gallery_items").update(row).eq("id", row.id).select("id").single()
    : await client.from("gallery_items").insert(row).select("id").single();
  if (error) return { error: error.message };
  return { success: true as const, id: data?.id ? String(data.id) : item.id };
}

export async function removeGalleryRecord(id: string) {
  if (isDemoMode) {
    const { deleteGalleryItem } = await import("@/lib/demo-store");
    deleteGalleryItem(id);
    return { success: true as const };
  }
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) {
    return { error: "Only CMS gallery items can be deleted from the admin panel." };
  }
  if (!hasAdminClient()) return { error: "Supabase not configured." };
  const client = createAdminClient();
  const { error } = await client.from("gallery_items").delete().eq("id", id);
  if (error) return { error: error.message };
  return { success: true as const };
}
