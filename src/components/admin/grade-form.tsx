"use client";

import { useTransition } from "react";
import { gradeSubmissionAction } from "@/app/actions/submissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Submission } from "@/lib/types";

export function GradeForm({ submission }: { submission: Submission }) {
  const [pending, start] = useTransition();

  return (
    <form
      className="mt-4 flex flex-wrap gap-3 border-t pt-4"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("id", submission.id);
        start(() => { void gradeSubmissionAction(fd); });
      }}
    >
      <Input name="grade" type="number" min="0" max="100" placeholder="Grade" defaultValue={submission.grade} className="w-24" />
      <Textarea name="feedback" placeholder="Feedback" rows={2} className="flex-1 min-w-[200px]" defaultValue={submission.feedback} />
      <Button type="submit" size="sm" disabled={pending}>{pending ? "…" : "Save grade"}</Button>
    </form>
  );
}
