"use client";

import { useTransition } from "react";
import { subscribeNewsletterAction } from "@/app/actions/newsletter";
import { showToast } from "@/components/ui/toast";

export function FooterNewsletter() {
  const [pending, start] = useTransition();

  return (
    <form
      className="mt-4 flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        start(async () => {
          const res = await subscribeNewsletterAction(fd);
          if (res.success) {
            showToast("You're on the list!", "success");
            (e.target as HTMLFormElement).reset();
          } else showToast(res.error ?? "Could not subscribe", "error");
        });
      }}
    >
      <input
        name="email"
        type="email"
        required
        placeholder="Email for updates"
        className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/50"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-[var(--voci-gold)] px-3 py-2 text-xs font-semibold text-[var(--voci-dark-blue)]"
      >
        {pending ? "…" : "Join"}
      </button>
    </form>
  );
}
