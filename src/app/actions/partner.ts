"use server";

import { revalidatePath } from "next/cache";
import { createPartnerInquiry } from "@/lib/demo-store";
import { isDemoMode } from "@/lib/config";
import { createClient } from "@/lib/supabase/server";
import { sendStaffAlert } from "@/lib/email";

export async function submitPartnerAction(formData: FormData) {
  const data = {
    org_name: String(formData.get("org_name")),
    contact_name: String(formData.get("contact_name")),
    email: String(formData.get("email")),
    phone: String(formData.get("phone") || ""),
    org_type: String(formData.get("org_type")),
    geography: String(formData.get("geography") || ""),
    intent: String(formData.get("intent")),
    message: String(formData.get("message") || ""),
  };

  if (!data.org_name || !data.contact_name || !data.email) {
    return { error: "Please fill required fields." };
  }

  if (isDemoMode) {
    createPartnerInquiry(data);
    return { success: true };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("partner_inquiries").insert(data);
  if (error) return { error: error.message };
  await sendStaffAlert("New partner inquiry", `${data.org_name} — ${data.contact_name} (${data.email})`);
  revalidatePath("/admin/messages");
  return { success: true };
}
