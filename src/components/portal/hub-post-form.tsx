"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createHubPostAction } from "@/app/actions/hubs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";

export function HubPostForm({ hubId }: { hubId: string }) {
  const [pending, start] = useTransition();
  const router = useRouter();

  return (
    <form
      className="mt-6 space-y-4 rounded-[1.75rem] border border-[var(--voci-navy)]/10 bg-[var(--voci-light-blue)] p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        fd.set("hub_id", hubId);
        start(async () => {
          const res = await createHubPostAction(fd);
          if (res?.error) {
            showToast(res.error, "error");
            return;
          }
          showToast("Posted to hub", "success");
          form.reset();
          router.refresh();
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
