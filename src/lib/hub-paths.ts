import { revalidatePath } from "next/cache";

/** Revalidate hub list, a specific hub feed, and admin moderation. */
export function revalidateHubPaths(hubSlug?: string) {
  revalidatePath("/portal/hubs");
  if (hubSlug) revalidatePath(`/portal/hubs/${hubSlug}`);
  revalidatePath("/admin/hubs");
  revalidatePath("/admin/impact");
}
