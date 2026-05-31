"use server";

import { revalidatePath } from "next/cache";
import { savePartnerRecord, removePartnerRecord } from "@/lib/data/partners";
import { uploadPublicFile } from "@/lib/storage";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { logAudit } from "@/lib/data/audit";
import type { PartnerRecord } from "@/lib/content/partner-data";

export async function savePartnerAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const id = String(formData.get("id") || crypto.randomUUID());
  let logoUrl = String(formData.get("logo_url") || "") || null;
  const logoFile = formData.get("logo_file") as File | null;

  if (logoFile && logoFile.size > 0) {
    const upload = await uploadPublicFile("partner-logos", `${id}/${logoFile.name}`, logoFile);
    if (upload.url) logoUrl = upload.url;
    else if (upload.error && !logoUrl) return { error: upload.error };
  }

  const item: PartnerRecord = {
    id,
    name: String(formData.get("name")),
    category: String(formData.get("category") || "") || null,
    logo_url: logoUrl,
    website_url: String(formData.get("website_url") || "") || null,
    status: (formData.get("status") as "active" | "prospect") || "prospect",
    sort_order: Number(formData.get("sort_order") || 0),
    published: formData.get("published") === "on",
  };

  if (!item.name) return { error: "Name required." };

  const res = await savePartnerRecord(item);
  if (res.error) return res;
  await logAudit(profile.id, "save", "partner", id);
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/impact");
  revalidatePath("/partner");
  revalidatePath("/admin/partners");
  return { success: true };
}

export async function deletePartnerAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };
  const id = String(formData.get("id"));
  const res = await removePartnerRecord(id);
  if (res.error) return res;
  await logAudit(profile.id, "delete", "partner", id);
  revalidatePath("/admin/partners");
  return { success: true };
}
