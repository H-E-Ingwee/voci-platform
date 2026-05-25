import { demoStore } from "@/lib/demo-store";
import { Card } from "@/components/ui/card";
import { GradeForm } from "@/components/admin/grade-form";

export default function AdminAssignmentsPage() {
  const subs = demoStore.submissions.filter((s) => s.status === "submitted" || s.status === "graded");

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-[var(--voci-gold)]">Assignment grading</h1>
      {subs.length === 0 ? (
        <p className="mt-8 opacity-70">No submissions to grade.</p>
      ) : (
        <div className="mt-8 space-y-4">
          {subs.map((s) => {
            const assignment = demoStore.assignments.find((a) => a.id === s.assignment_id);
            const user = demoStore.profiles.get(s.user_id);
            return (
              <Card key={s.id} className="bg-white text-[var(--voci-navy)]">
                <p className="font-semibold">{assignment?.title}</p>
                <p className="text-sm opacity-70">{user?.full_name}</p>
                {s.content_text && <p className="mt-2 text-sm">{s.content_text}</p>}
                {s.file_url && (
                  <a href={s.file_url} className="mt-1 inline-block text-sm text-[var(--voci-gold)]" target="_blank" rel="noreferrer">
                    Media link →
                  </a>
                )}
                <GradeForm submission={s} />
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
