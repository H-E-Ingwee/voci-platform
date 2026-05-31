import { demoStore } from "@/lib/demo-store";
import { getCurrentProfile } from "@/lib/auth";
import { PageHeader } from "@/components/ui/page-header";
import { AssignmentsKanban } from "@/components/portal/assignments-kanban";

export default async function AssignmentsPage() {
  const profile = await getCurrentProfile();

  return (
    <div>
      <PageHeader
        title="Assignments"
        description="Submit voice presentations and reflections — track status from to-do through graded."
      />
      <AssignmentsKanban
        assignments={demoStore.assignments}
        submissions={demoStore.submissions}
        userId={profile!.id}
      />
    </div>
  );
}
