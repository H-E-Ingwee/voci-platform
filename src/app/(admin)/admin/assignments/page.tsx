import { getSubmissionsForGrading, getActiveCohort } from "@/lib/data/portal";
import { Card } from "@/components/ui/card";
import { GradeForm } from "@/components/admin/grade-form";
import { CreateAssignmentForm } from "@/components/admin/create-assignment";

export default async function AdminAssignmentsPage() {
  const [subs, cohort] = await Promise.all([getSubmissionsForGrading(), getActiveCohort()]);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Assignment grading</h1>
      <CreateAssignmentForm cohortId={cohort.id} />
      {subs.length === 0 ? (
        <p className="mt-8 opacity-70">No submissions to grade yet.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {subs.map((s) => (
            <Card key={s.id} className="bg-white text-[var(--voci-navy)]">
              <p className="font-semibold">{s.assignment_title ?? "Assignment"}</p>
              <p className="text-sm opacity-70">{s.member_name}</p>
              {s.content_text && <p className="mt-2 text-sm">{s.content_text}</p>}
              {s.file_url && (
                <a
                  href={s.file_url}
                  className="mt-1 inline-block text-sm text-[var(--voci-gold)]"
                  target="_blank"
                  rel="noreferrer"
                >
                  View upload →
                </a>
              )}
              <GradeForm submission={s} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
