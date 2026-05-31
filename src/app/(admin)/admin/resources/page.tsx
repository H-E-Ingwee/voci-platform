import { getResources, getActiveCohort } from "@/lib/data/portal";
import { AdminResourcesClient } from "@/components/admin/admin-resources-client";

export default async function AdminResourcesPage() {
  const [resources, cohort] = await Promise.all([getResources(), getActiveCohort()]);
  return <AdminResourcesClient resources={resources} cohortId={cohort.id} />;
}
