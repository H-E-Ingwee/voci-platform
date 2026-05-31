import { getAdminPartners } from "@/lib/data/partners";
import { AdminPartnersClient } from "@/components/admin/admin-partners-client";

export default async function AdminPartnersPage() {
  const items = await getAdminPartners();
  return <AdminPartnersClient items={items} />;
}
