"use client";

import { useState, useTransition } from "react";
import { submitAssignmentAction } from "@/app/actions/submissions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Submission } from "@/lib/types";

export function AssignmentSubmitForm({
  assignmentId,
  existing,
}: {
  assignmentId: string;
  existing?: Submission;
}) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("assignment_id", assignmentId);
    start(async () => {
      const res = await submitAssignmentAction(fd);
      setMsg(res.success ? "Submitted!" : res.error ?? "Error");
    });
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 border-t pt-4">
      <Textarea
        name="content"
        placeholder="Reflection notes or transcript"
        defaultValue={existing?.content_text}
        rows={3}
      />
      <Input
        name="file_url"
        placeholder="Audio/video link (Google Drive, etc.)"
        defaultValue={existing?.file_url}
      />
      <Button type="submit" size="sm" disabled={pending}>
        {pending ? "Submitting…" : existing?.status === "submitted" ? "Update submission" : "Submit"}
      </Button>
      {msg && <p className="text-sm text-[var(--voci-success)]">{msg}</p>}
    </form>
  );
}
