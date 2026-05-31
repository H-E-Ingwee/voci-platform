import { getContactMessages, getPartnerInquiries } from "@/lib/data/messages";
import { AdminMessagesClient } from "@/components/admin/admin-messages-client";

export default async function AdminMessagesPage() {
  const [contacts, partners] = await Promise.all([getContactMessages(), getPartnerInquiries()]);
  return <AdminMessagesClient contacts={contacts} partners={partners} />;
}
