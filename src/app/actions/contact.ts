"use server";

import { isDemoMode } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function submitContactAction(formData: FormData) {
  const row = {
    name: String(formData.get("name")),
    email: String(formData.get("email")),
    phone: String(formData.get("phone") || "") || null,
    subject: String(formData.get("subject")),
    message: String(formData.get("message")),
  };

  if (!row.name || !row.email || !row.subject || !row.message) {
    return { error: "Please complete all required fields." };
  }

  if (isDemoMode) return { success: true };

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert(row);
  if (error) return { error: error.message };
  revalidatePath("/admin/messages");
  return { success: true };
}
