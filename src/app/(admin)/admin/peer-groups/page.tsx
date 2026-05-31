import { getPeerGroups, getMembers, getActiveCohort } from "@/lib/data/portal";
import { AdminPeerGroupsClient } from "@/components/admin/admin-peer-groups-client";

export default async function AdminPeerGroupsPage() {
  const [groups, members, cohort] = await Promise.all([
    getPeerGroups(),
    getMembers(),
    getActiveCohort(),
  ]);
  return (
    <AdminPeerGroupsClient
      groups={groups}
      members={members.filter((m) => m.role === "member")}
      cohortId={cohort.id}
    />
  );
}
