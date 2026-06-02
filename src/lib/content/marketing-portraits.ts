import { getPublishedGallery } from "@/lib/content/gallery";
import { BRAND } from "@/lib/content/brand";

/** Gallery photos for team / leadership portraits until dedicated headshots exist */
export async function getGalleryPortraitUrls(count: number): Promise<string[]> {
  try {
    const items = await getPublishedGallery();
    const urls = items.map((i) => i.imageUrl).filter(Boolean);
    if (urls.length === 0) return [];
    if (urls.length >= count) return urls.slice(0, count);
    const result = [...urls];
    while (result.length < count) {
      result.push(urls[result.length % urls.length]!);
    }
    return result.slice(0, count);
  } catch {
    return [];
  }
}

export type PortraitMember = {
  name: string;
  title: string;
  bio: string;
  /** Index into gallery portrait list */
  portraitIndex?: number;
};

export async function withGalleryPortraits<T extends PortraitMember>(
  members: T[]
): Promise<(T & { image: string })[]> {
  const portraits = await getGalleryPortraitUrls(Math.max(members.length, 6));
  const fallback = BRAND.logo;

  return members.map((member, i) => {
    const idx = member.portraitIndex ?? i;
    const image = portraits[idx] ?? portraits[i % Math.max(portraits.length, 1)] ?? fallback;
    return { ...member, image };
  });
}
