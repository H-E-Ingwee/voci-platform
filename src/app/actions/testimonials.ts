"use server";

import { revalidatePath } from "next/cache";
import { saveTestimonialRecord, removeTestimonialRecord } from "@/lib/data/testimonials";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import type { TestimonialRecord } from "@/lib/data/testimonials";

export async function saveTestimonialAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };

  const item: TestimonialRecord = {
    id: String(formData.get("id") || ""),
    quote: String(formData.get("quote")),
    author: String(formData.get("author")),
    role: String(formData.get("role") || "") || null,
    impact: String(formData.get("impact") || "") || null,
    avatar_url: String(formData.get("avatar_url") || "") || null,
    published: formData.get("published") === "on",
    sort_order: Number(formData.get("sort_order") || 0),
  };

  if (!item.quote || !item.author) return { error: "Quote and author required." };
  const res = await saveTestimonialRecord(item);
  if (res.error) return res;
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  return { success: true };
}

export async function deleteTestimonialAction(formData: FormData) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) return { error: "Unauthorized" };
  const res = await removeTestimonialRecord(String(formData.get("id")));
  if (res.error) return res;
  revalidatePath("/admin/testimonials");
  return { success: true };
}
