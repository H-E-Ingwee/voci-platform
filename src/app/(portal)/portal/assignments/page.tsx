import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { AssignmentsKanban } from "@/components/portal/assignments-kanban";
import { getAssignments, getSubmissions } from "@/lib/data/portal";

export default async function AssignmentsPage() {
  const profile = await getCurrentProfile();
  const [assignments, submissions] = await Promise.all([
    getAssignments(),
    getSubmissions(profile!.id),
  ]);

  return (
    <div>
      <PageHeader title="Assignments" description="Submit voice presentations and track grading status." />
      <AssignmentsKanban assignments={assignments} submissions={submissions} userId={profile!.id} />
    </div>
  );
}
