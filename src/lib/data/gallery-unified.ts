import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";
import type { GalleryItem, GalleryPillar } from "@/lib/content/gallery-data";
import { GALLERY_ITEMS } from "@/lib/content/gallery-data";

const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif)$/i;

function supabasePublicUrl(path: string) {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "") ?? "";
  return `${base}/storage/v1/object/public/gallery/${path.replace(/^\/+/, "")}`;
}

function titleFromPath(path: string) {
  const raw = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Session photo";
  return raw.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function pillarFromPath(path: string): GalleryPillar {
  if (path.includes("hub-post")) return "Hubs";
  if (/brand/i.test(path)) return "Branding";
  if (/lead/i.test(path)) return "Leadership";
  if (/found/i.test(path)) return "Foundation";
  return "Communication";
}

function normalizeUrl(url: string) {
  return url.split("?")[0].toLowerCase();
}

async function getTableGalleryItems(publishedOnly: boolean): Promise<GalleryItem[]> {
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  let q = admin.from("gallery_items").select("*").order("session_date", { ascending: false });
  if (publishedOnly) q = q.eq("published", true);
  const { data, error } = await q;
  if (error) {
    console.error("[gallery] gallery_items:", error.message);
    return [];
  }
  return (data ?? []).map((row) => ({
    id: String(row.id),
    title: String(row.title),
    sessionDate: String(row.session_date ?? "").slice(0, 10) || new Date().toISOString().slice(0, 10),
    pillar: (row.pillar as GalleryPillar) ?? "Communication",
    caption: String(row.caption ?? ""),
    imageUrl: String(row.image_url),
    featured: Boolean(row.featured),
    published: Boolean(row.published),
  }));
}

async function getHubPostGalleryItems(): Promise<GalleryItem[]> {
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("hub_posts")
    .select("id, title, body, image_url, created_at")
    .not("image_url", "is", null)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[gallery] hub_posts images:", error.message);
    return [];
  }
  return (data ?? [])
    .filter((row) => row.image_url)
    .map((row) => ({
      id: `hub-${row.id}`,
      title: row.title ? String(row.title) : "Hub moment",
      sessionDate: String(row.created_at).slice(0, 10),
      pillar: "Hubs",
      caption: row.body ? String(row.body).slice(0, 160) : "",
      imageUrl: String(row.image_url),
      featured: false,
      published: true,
    }));
}

async function listStorageGalleryItems(): Promise<GalleryItem[]> {
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const results: GalleryItem[] = [];
  const seenPaths = new Set<string>();

  async function walk(prefix: string) {
    const { data, error } = await admin.storage.from("gallery").list(prefix, {
      limit: 200,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error) {
      console.error(`[gallery] storage list ${prefix}:`, error.message);
      return;
    }
    if (!data?.length) return;

    for (const entry of data) {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (!entry.name) continue;

      const looksLikeFile = IMAGE_EXT.test(entry.name);
      const maybeFolder = !looksLikeFile && entry.id === null;

      if (maybeFolder) {
        await walk(path);
        continue;
      }
      if (!looksLikeFile) continue;
      if (seenPaths.has(path)) continue;
      seenPaths.add(path);

      const created =
        (entry.created_at as string | undefined) ??
        (entry.updated_at as string | undefined) ??
        new Date().toISOString();

      results.push({
        id: `storage-${path.replace(/[/\\]/g, "-")}`,
        title: titleFromPath(path),
        sessionDate: created.slice(0, 10),
        pillar: pillarFromPath(path),
        caption: "",
        imageUrl: supabasePublicUrl(path),
        featured: false,
        published: true,
      });
    }
  }

  await walk("");
  return results;
}

function mergeGalleryItems(sources: GalleryItem[][]): GalleryItem[] {
  const byUrl = new Map<string, GalleryItem>();

  for (const list of sources) {
    for (const item of list) {
      if (!item.imageUrl?.trim()) continue;
      const key = normalizeUrl(item.imageUrl);
      const existing = byUrl.get(key);
      if (!existing) {
        byUrl.set(key, item);
        continue;
      }
      // Prefer CMS rows (UUID ids) over synthetic hub/storage entries
      const existingIsCms = /^[0-9a-f-]{36}$/i.test(existing.id);
      const incomingIsCms = /^[0-9a-f-]{36}$/i.test(item.id);
      if (!existingIsCms && incomingIsCms) byUrl.set(key, item);
    }
  }

  return [...byUrl.values()].sort((a, b) => b.sessionDate.localeCompare(a.sessionDate));
}

/** All gallery photos: CMS table + hub post images + storage bucket (deduped). */
export async function getUnifiedGalleryItems(options?: {
  publishedOnly?: boolean;
}): Promise<GalleryItem[]> {
  const publishedOnly = options?.publishedOnly ?? false;

  if (isDemoMode) {
    const items = demoStore.galleryItems.length > 0 ? demoStore.galleryItems : [...GALLERY_ITEMS];
    return publishedOnly ? items.filter((i) => i.published) : items;
  }

  const [table, hub, storage] = await Promise.all([
    getTableGalleryItems(publishedOnly),
    getHubPostGalleryItems(),
    listStorageGalleryItems(),
  ]);

  let merged = mergeGalleryItems([table, hub, storage]);
  if (publishedOnly) merged = merged.filter((i) => i.published);
  return merged;
}
