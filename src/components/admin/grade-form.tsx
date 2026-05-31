"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { gradeSubmissionAction } from "@/app/actions/submissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";
import type { Submission } from "@/lib/types";

export function GradeForm({ submission }: { submission: Submission }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <form
      className="mt-4 space-y-3 rounded-[1.75rem] border border-[var(--voci-navy)]/10 bg-[var(--voci-light-blue)] p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("id", submission.id);
        start(async () => {
          const res = await gradeSubmissionAction(fd);
          if (res.success) {
            showToast("Grade saved", "success");
            router.refresh();
          } else {
            showToast(res.error ?? "Failed to save grade", "error");
          }
        });
      }}
    >
      <div className="grid gap-3 sm:grid-cols-[120px_minmax(0,1fr)]">
        <Input
          name="grade"
          type="number"
          min="0"
          max="100"
          placeholder="Grade"
          defaultValue={submission.grade}
          className="w-full"
        />
        <Textarea
          name="feedback"
          placeholder="Feedback"
          rows={2}
          className="min-h-[120px]"
          defaultValue={submission.feedback}
        />
      </div>
      <div className="flex justify-end">
        <Button type="submit" size="sm" disabled={pending}>
          {pending ? "Saving…" : "Save grade"}
        </Button>
      </div>
    </form>
  );
}
