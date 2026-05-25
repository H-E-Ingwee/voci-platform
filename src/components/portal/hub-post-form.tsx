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
      className="mt-6 space-y-3 rounded-xl border bg-white p-4"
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
      <Input name="title" placeholder="Title (optional)" />
      <Textarea name="body" placeholder="Share an article, insight, or reflection…" required rows={3} />
      <Button type="submit" size="sm" disabled={pending}>{pending ? "Posting…" : "Post to hub"}</Button>
    </form>
  );
}
