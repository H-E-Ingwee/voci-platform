import { demoStore } from "@/lib/demo-store";
import { getCurrentProfile } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { AssignmentSubmitForm } from "@/components/portal/assignment-form";

export default async function AssignmentsPage() {
  const profile = await getCurrentProfile();

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">Assignments</h1>
      <p className="mt-2 text-sm text-[var(--voci-navy)]/70">
        Submit voice presentations and reflections here — replaces WhatsApp admin submissions.
      </p>
      <div className="mt-8 space-y-6">
        {demoStore.assignments.map((a) => {
          const sub = demoStore.submissions.find(
            (s) => s.assignment_id === a.id && s.user_id === profile!.id
          );
          return (
            <Card key={a.id}>
              <h2 className="font-display text-lg font-semibold">{a.title}</h2>
              {a.description && <p className="mt-1 text-sm text-[var(--voci-navy)]/70">{a.description}</p>}
              {sub?.status === "graded" && (
                <p className="mt-2 text-sm text-[var(--voci-success)]">
                  Graded: {sub.grade}/100 — {sub.feedback}
                </p>
              )}
              {sub?.status === "submitted" && (
                <p className="mt-2 text-sm text-[var(--voci-gold)]">Submitted — awaiting review</p>
              )}
              <AssignmentSubmitForm assignmentId={a.id} existing={sub} />
            </Card>
          );
        })}
      </div>
    </div>
  );
}
