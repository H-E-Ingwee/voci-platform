"use client";

import { useTransition } from "react";
import { subscribeNewsletterAction } from "@/app/actions/newsletter";
import { showToast } from "@/components/ui/toast";

export function EventsNewsletterForm() {
  const [pending, start] = useTransition();

  return (
    <form
      className="mx-auto flex max-w-md animate-fade-in-up flex-col gap-3 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        start(async () => {
          const res = await subscribeNewsletterAction(fd);
          if (res.success) {
            showToast("Subscribed — watch your inbox!", "success");
            (e.target as HTMLFormElement).reset();
          } else showToast(res.error ?? "Could not subscribe", "error");
        });
      }}
    >
      <input
        name="email"
        type="email"
        placeholder="Enter your email"
        required
        className="flex-1 rounded-lg px-6 py-3 text-[var(--voci-dark-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--voci-gold)]"
      />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg bg-[var(--voci-gold)] px-8 py-3 font-bold text-[var(--voci-dark-blue)] transition-all hover:bg-white hover:shadow-lg disabled:opacity-60"
      >
        {pending ? "…" : "Subscribe"}
      </button>
    </form>
  );
}
