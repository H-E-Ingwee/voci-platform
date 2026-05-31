import { redirect } from "next/navigation";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { getImpactMetrics } from "@/lib/data/portal";
import { getContactMessages, getPartnerInquiries } from "@/lib/data/messages";
import { AdminShell } from "@/components/admin/admin-shell";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) redirect("/login?next=/admin");

  const [metrics, contacts, partners] = await Promise.all([
    getImpactMetrics(),
    getContactMessages(),
    getPartnerInquiries(),
  ]);

  const unreadMessages =
    contacts.filter((m) => m.status === "new").length +
    partners.filter((m) => m.status === "new").length;

  return (
    <AdminShell badges={{ pendingApplications: metrics.pendingApplications, unreadMessages }}>
      {children}
    </AdminShell>
  );
}
