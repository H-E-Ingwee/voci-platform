import { getMembers, getActiveCohort } from "@/lib/data/portal";
import { AdminMembersClient } from "@/components/admin/admin-members-client";

export default async function AdminMembersPage() {
  const [members, cohort] = await Promise.all([getMembers(), getActiveCohort()]);
  return <AdminMembersClient members={members} cohortId={cohort.id} />;
}
