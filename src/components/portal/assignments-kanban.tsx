"use client";

import { AssignmentSubmitForm } from "@/components/portal/assignment-form";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/utils";
import type { Assignment, Submission } from "@/lib/types";

const columns: { id: string; label: string; match: (status?: string) => boolean }[] = [
  { id: "todo", label: "To do", match: (s) => !s || s === "draft" },
  { id: "submitted", label: "Submitted", match: (s) => s === "submitted" },
  { id: "graded", label: "Graded", match: (s) => s === "graded" || s === "returned" },
];

export function AssignmentsKanban({
  assignments,
  submissions,
  userId,
}: {
  assignments: Assignment[];
  submissions: Submission[];
  userId: string;
}) {
  if (assignments.length === 0) {
    return (
      <EmptyState
        title="No assignments yet"
        description="Check back after your next session."
        actionLabel="View sessions"
        actionHref="/portal/sessions"
      />
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {columns.map((col) => {
        const items = assignments.filter((a) => {
          const sub = submissions.find((s) => s.assignment_id === a.id && s.user_id === userId);
          return col.match(sub?.status);
        });

        return (
          <div key={col.id} className="rounded-2xl bg-white/80 p-4 shadow-sm">
            <h3 className="mb-4 font-display font-bold text-[var(--voci-dark-blue)]">
              {col.label}
              <span className="ml-2 text-sm font-normal text-[var(--voci-muted)]">({items.length})</span>
            </h3>
            <div className="space-y-4">
              {items.map((a) => {
                const sub = submissions.find((s) => s.assignment_id === a.id && s.user_id === userId);
                const urgent = a.due_at && new Date(a.due_at) < new Date(Date.now() + 3 * 86400000);
                return (
                  <div key={a.id} className="rounded-xl border border-[var(--voci-border)] bg-white p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      {urgent && col.id === "todo" && <Badge variant="danger">Due soon</Badge>}
                      {a.due_at && (
                        <span className="text-xs text-[var(--voci-muted)]">Due {formatDateTime(a.due_at)}</span>
                      )}
                    </div>
                    <h4 className="mt-2 font-semibold text-[var(--voci-dark-blue)]">{a.title}</h4>
                    {a.description && <p className="mt-1 text-sm text-[var(--voci-muted)]">{a.description}</p>}
                    {sub?.status === "graded" && (
                      <div className="mt-3 rounded-lg bg-green-50 p-3 text-sm">
                        <p className="font-semibold text-green-800">Grade: {sub.grade}/100</p>
                        {sub.feedback && <p className="mt-1 text-green-700">{sub.feedback}</p>}
                      </div>
                    )}
                    {col.id !== "graded" && (
                      <AssignmentSubmitForm assignmentId={a.id} existing={sub} />
                    )}
                  </div>
                );
              })}
              {items.length === 0 && (
                <p className="py-8 text-center text-sm text-[var(--voci-muted)]">Nothing here</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
