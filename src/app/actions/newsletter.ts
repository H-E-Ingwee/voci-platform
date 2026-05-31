"use server";

import { revalidatePath } from "next/cache";
import { isDemoMode } from "@/lib/config";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";

export async function subscribeNewsletterAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email || !email.includes("@")) return { error: "Valid email required." };

  if (isDemoMode) return { success: true };

  if (!hasAdminClient()) {
    return { error: "Newsletter signup is not configured yet." };
  }

  const admin = createAdminClient();
  const { error } = await admin.from("contact_messages").insert({
    name: "Newsletter subscriber",
    email,
    subject: "Newsletter signup",
    message: "Subscribed via events or footer form.",
    status: "new",
  });
  if (error) return { error: error.message };

  revalidatePath("/events");
  return { success: true };
}
