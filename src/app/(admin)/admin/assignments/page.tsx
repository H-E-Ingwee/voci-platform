import { getSubmissionsForGrading, getActiveCohort } from "@/lib/data/portal";
import { AdminGradingClient } from "@/components/admin/admin-grading-client";

export default async function AdminAssignmentsPage() {
  const [subs, cohort] = await Promise.all([getSubmissionsForGrading(), getActiveCohort()]);
  return <AdminGradingClient subs={subs} cohortId={cohort.id} />;
}
