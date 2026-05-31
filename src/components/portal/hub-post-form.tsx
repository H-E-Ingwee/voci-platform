"use client";

import { useTransition } from "react";
import { createHubPostAction } from "@/app/actions/hubs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function HubPostForm({ hubId }: { hubId: string }) {
  const [pending, start] = useTransition();

  return (
    <form
      className="mt-6 space-y-4 rounded-[1.75rem] border border-[var(--voci-navy)]/10 bg-[var(--voci-light-blue)] p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        fd.set("hub_id", hubId);
        start(async () => {
          await createHubPostAction(fd);
          e.currentTarget.reset();
        });
      }}
    >
      <div className="space-y-2">
        <p className="text-sm font-semibold text-[var(--voci-dark-blue)]">Share a hub insight</p>
        <p className="text-sm text-[var(--voci-navy)]/70">Keep your hub active with reflections, links and recommendations.</p>
      </div>
      <Input name="title" placeholder="Title (optional)" />
      <Textarea name="body" placeholder="Share an article, insight, or reflection…" required rows={3} />
      <Button type="submit" size="sm" disabled={pending}>{pending ? "Posting…" : "Post to hub"}</Button>
    </form>
  );
}
