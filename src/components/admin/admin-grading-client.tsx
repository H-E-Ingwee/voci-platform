"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/ui/page-header";
import { Panel } from "@/components/ui/panel";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { GradeForm } from "@/components/admin/grade-form";
import { CreateAssignmentForm } from "@/components/admin/create-assignment";
import type { Submission } from "@/lib/types";

type GradedSubmission = Submission & { assignment_title?: string; member_name?: string };

export function AdminGradingClient({
  subs,
  cohortId,
}: {
  subs: GradedSubmission[];
  cohortId: string;
}) {
  const [tab, setTab] = useState<"needs" | "all">("needs");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subs.filter((s) => {
      if (tab === "needs" && s.status !== "submitted") return false;
      if (!q) return true;
      return (
        (s.assignment_title ?? "").toLowerCase().includes(q) ||
        (s.member_name ?? "").toLowerCase().includes(q)
      );
    });
  }, [subs, tab, query]);

  const needsCount = subs.filter((s) => s.status === "submitted").length;

  return (
    <div>
      <PageHeader title="Assignment grading" description="Review submissions and publish feedback." />
      <CreateAssignmentForm cohortId={cohortId} />

      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("needs")}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
            tab === "needs" ? "bg-[var(--voci-blue)] text-white" : "bg-white text-[var(--voci-muted)]"
          }`}
        >
          Needs grading ({needsCount})
        </button>
        <button
          type="button"
          onClick={() => setTab("all")}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
            tab === "all" ? "bg-[var(--voci-blue)] text-white" : "bg-white text-[var(--voci-muted)]"
          }`}
        >
          All submissions
        </button>
      </div>

      <Input
        placeholder="Filter by assignment or member…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mt-4 max-w-md bg-white"
      />

      {filtered.length === 0 ? (
        <EmptyState
          title={tab === "needs" ? "Inbox clear" : "No submissions"}
          description="Member submissions appear here when assignments are turned in."
          actionLabel="View portal assignments"
          actionHref="/portal/assignments"
        />
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((s) => (
            <Panel key={s.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[var(--voci-dark-blue)]">{s.assignment_title ?? "Assignment"}</p>
                <span className="text-xs font-semibold uppercase text-[var(--voci-muted)]">{s.status}</span>
              </div>
              <p className="text-sm text-[var(--voci-muted)]">{s.member_name}</p>
              {s.content_text && <p className="mt-2 text-sm">{s.content_text}</p>}
              {s.file_url && (
                <a href={s.file_url} className="mt-1 inline-block text-sm text-[var(--voci-blue)]" target="_blank" rel="noreferrer">
                  View upload →
                </a>
              )}
              <GradeForm submission={s} />
            </Panel>
          ))}
        </div>
      )}
    </div>
  );
}
