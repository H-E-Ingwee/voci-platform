"use client";

import { useTransition } from "react";
import { subscribeNewsletterAction } from "@/app/actions/newsletter";
import { showToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  variant = "footer",
  className,
}: {
  variant?: "footer" | "events";
  className?: string;
}) {
  const [pending, start] = useTransition();
  const isEvents = variant === "events";

  return (
    <form
      className={cn(
        isEvents
          ? "mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          : "mt-4 flex gap-2",
        className
      )}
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
        placeholder={isEvents ? "Enter your email" : "Email for updates"}
        className={
          isEvents
            ? "flex-1 rounded-lg px-6 py-3 text-[var(--voci-dark-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--voci-gold)]"
            : "min-w-0 flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/50"
        }
      />
      <button
        type="submit"
        disabled={pending}
        className={
          isEvents
            ? "rounded-lg bg-[var(--voci-gold)] px-8 py-3 font-bold text-[var(--voci-dark-blue)] transition-all hover:bg-white hover:shadow-lg disabled:opacity-60"
            : "rounded-lg bg-[var(--voci-gold)] px-3 py-2 text-xs font-semibold text-[var(--voci-dark-blue)] disabled:opacity-60"
        }
      >
        {pending ? "…" : isEvents ? "Subscribe" : "Join"}
      </button>
    </form>
  );
}
