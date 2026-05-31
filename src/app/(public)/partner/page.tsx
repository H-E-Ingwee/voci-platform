"use client";

import { useState } from "react";
import { submitPartnerAction } from "@/app/actions/partner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FormSection from "@/components/ui/form-section";

export default function PartnerPage() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const res = await submitPartnerAction(new FormData(e.currentTarget));
    if (res.success) setDone(true);
    else setError(res.error ?? "Failed");
    setPending(false);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold">Thank you</h1>
        <p className="mt-4 text-[var(--voci-navy)]/80">Our partnerships team will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Partner with VOCI</h1>
      <p className="mt-4 text-[var(--voci-navy)]/80">
        Institutions, CBOs, corporates, and young professional networks — build transformative impact together.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6 rounded-[2rem] bg-white p-8 shadow-lg">
        <FormSection title="Partner inquiry" subtitle="Tell us about your organisation and partnership interest" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input name="org_name" placeholder="Organisation name *" required />
          <Input name="contact_name" placeholder="Contact name *" required />
          <Input name="email" type="email" placeholder="Email *" required />
          <Input name="phone" placeholder="Phone" />
        </div>
        <select name="org_type" required className="w-full rounded-2xl border border-[var(--voci-navy)]/10 bg-white px-4 py-3">
          <option value="">Organisation type *</option>
          <option>University / School</option>
          <option>CBO / NGO</option>
          <option>Corporate</option>
          <option>Faith institution</option>
          <option>Professional network</option>
          <option>Other</option>
        </select>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input name="geography" placeholder="Geography / county" />
          <select name="intent" required className="w-full rounded-2xl border border-[var(--voci-navy)]/10 bg-white px-4 py-3">
          <option value="">Partnership intent *</option>
          <option>Programme delivery</option>
          <option>Sponsorship / funding</option>
          <option>Mentorship / YPN</option>
          <option>Venue / logistics</option>
          <option>Advocacy coalition</option>
        </select>
        </div>
        <Textarea name="message" placeholder="Tell us about your partnership vision" rows={4} />
        {error && <p className="text-sm text-[var(--voci-danger)]">{error}</p>}
        <Button type="submit" disabled={pending} className="w-full rounded-[1.5rem]">
          {pending ? "Sending…" : "Submit inquiry"}
        </Button>
      </form>
    </div>
  );
}
