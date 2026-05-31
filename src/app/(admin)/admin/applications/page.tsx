import { getApplications } from "@/lib/data/portal";
import { AdminApplicationsClient } from "@/components/admin/admin-applications-client";

export default async function AdminApplicationsPage() {
  const apps = await getApplications();
  return <AdminApplicationsClient apps={apps} />;
}
