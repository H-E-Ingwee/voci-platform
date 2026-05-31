"use client";

import { useState } from "react";
import { submitApplicationAction } from "@/app/actions/applications";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SPHERES } from "@/lib/types";

export default function ApplyPage() {
  const [result, setResult] = useState<{ success?: boolean; ref?: string; error?: string } | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const fd = new FormData(e.currentTarget);
    const res = await submitApplicationAction(fd);
    setResult(res);
    setPending(false);
  }

  if (result?.success) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-[var(--voci-success)]">Application received</h1>
        <p className="mt-4">Reference: <strong>{result.ref}</strong></p>
        <p className="mt-2 text-sm text-[var(--voci-navy)]/70">
          The Membership Review Committee will respond within 7 days.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Member Application</h1>
      <p className="mt-2 text-sm text-[var(--voci-navy)]/70">Cohort 1 — Murang&apos;a University of Technology · 2026</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8 rounded-[2rem] bg-white p-8 shadow-lg">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-5">
            <p className="text-lg font-semibold text-[var(--voci-dark-blue)]">Tell us about you</p>
            <Input name="full_name" placeholder="Full name *" required />
            <Input name="email" type="email" placeholder="Email *" required />
            <Input name="phone" placeholder="Phone (+254...) *" required />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input name="date_of_birth" type="date" />
              <Input name="year_of_study" placeholder="Year of study" />
            </div>
            <Input name="course" placeholder="Course / programme" />
            <Input name="student_id" placeholder="Student ID" />
            <select name="gender" className="w-full rounded-2xl border border-[var(--voci-navy)]/10 bg-white px-4 py-3 text-[var(--voci-navy)]">
              <option value="">Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Prefer not to say</option>
            </select>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-lg font-semibold text-[var(--voci-dark-blue)]">Your journey</p>
              <p className="mt-2 text-sm text-[var(--voci-navy)]/70">
                Share why you want to join VOCI and the skill you are most excited to build.
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Background (max 50 words)</label>
              <Textarea name="background" rows={3} className="mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Why VOCI? (max 100 words)</label>
              <Textarea name="why_voci" rows={4} className="mt-1" />
            </div>
            <Input name="skill_goal" placeholder="One skill to develop *" required />
            <div>
              <label className="text-sm font-medium">Sphere of influence</label>
              <select name="sphere" className="mt-1 w-full rounded-2xl border border-[var(--voci-navy)]/10 bg-white px-4 py-3 text-[var(--voci-navy)]">
                <option value="">Select sphere</option>
                {SPHERES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <label className="flex items-start gap-3 rounded-3xl border border-[var(--voci-navy)]/10 bg-[var(--voci-blue)]/5 p-4 text-sm text-[var(--voci-navy)]">
          <input type="checkbox" name="commitment" required className="mt-1 h-5 w-5 rounded-lg border border-[var(--voci-navy)]/20 bg-white" />
          <span>
            I commit to 70% attendance, uphold VOCI core values, and confirm this information is accurate.
          </span>
        </label>

        {result?.error && <p className="text-sm text-[var(--voci-red)]">{result.error}</p>}
        <Button type="submit" disabled={pending} className="w-full rounded-[1.5rem]">
          {pending ? "Submitting…" : "Submit application"}
        </Button>
      </form>
    </div>
  );
}
