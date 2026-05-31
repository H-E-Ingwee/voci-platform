import { isDemoMode } from "@/lib/config";
import { demoStore } from "@/lib/demo-store";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export interface PartnerInquiry {
  id: string;
  org_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  org_type: string;
  geography?: string;
  intent: string;
  message?: string;
  status: string;
  created_at: string;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isDemoMode) return [];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) console.error("[messages] contact:", error.message);
  return (data as ContactMessage[]) ?? [];
}

export async function getPartnerInquiries(): Promise<PartnerInquiry[]> {
  if (isDemoMode) return [...demoStore.partnerInquiries];
  if (!hasAdminClient()) return [];
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("partner_inquiries")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) console.error("[messages] partner:", error.message);
  return (data as PartnerInquiry[]) ?? [];
}
