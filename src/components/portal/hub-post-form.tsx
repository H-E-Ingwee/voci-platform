"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createHubPostAction } from "@/app/actions/hubs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { showToast } from "@/components/ui/toast";
import { ImagePlus } from "lucide-react";

export function HubPostForm({ hubId, hubSlug }: { hubId: string; hubSlug: string }) {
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
        fd.set("hub_slug", hubSlug);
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
        <p className="text-sm font-semibold text-[var(--voci-dark-blue)]">Share a hub update</p>
        <p className="text-sm text-[var(--voci-navy)]/70">
          Post reflections, links, session photos, or resources for your hub.
        </p>
      </div>
      <Input name="title" placeholder="Title (optional)" />
      <Textarea name="body" placeholder="What did you learn, build, or want feedback on?" rows={3} />
      <FormFieldImage />
      <Button type="submit" size="sm" disabled={pending}>
        {pending ? "Posting…" : "Post to hub"}
      </Button>
    </form>
  );
}

function FormFieldImage() {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[var(--voci-blue)]/40 bg-white px-4 py-3 text-sm text-[var(--voci-muted)] hover:border-[var(--voci-blue)]">
      <ImagePlus className="h-5 w-5 shrink-0 text-[var(--voci-blue)]" />
      <span>Add a photo (optional)</span>
      <Input name="image" type="file" accept="image/*" className="sr-only" />
    </label>
  );
}
