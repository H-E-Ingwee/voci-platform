"use client";

import { useState } from "react";
import Link from "next/link";
import { submitApplicationAction } from "@/app/actions/applications";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormCard } from "@/components/ui/form-card";
import { FormStepper } from "@/components/ui/form-stepper";
import { FormField } from "@/components/ui/form-field";
import { PageHero } from "@/components/marketing/page-hero";
import { COHORT_COPY } from "@/lib/content/brand";
import { ApplyFaq } from "@/components/marketing/apply-faq";
import { showToast } from "@/components/ui/toast";
import { SPHERES } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";

const STEPS = ["Personal", "Goals", "Commitment"];

function wordCount(text: string) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

export function ApplyForm({ heroImage }: { heroImage: string }) {
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<{ success?: boolean; ref?: string; error?: string } | null>(null);
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    occupation: "",
    organisation: "",
    location: "",
    background: "",
    why_voci: "",
    skill_goal: "",
    sphere: "",
    availability: "",
    referrer: "",
    commitment: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validateStep(s: number) {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.full_name.trim()) e.full_name = "Required";
      if (!form.email.trim()) e.email = "Required";
      if (!form.phone.trim()) e.phone = "Required";
    }
    if (s === 1) {
      if (!form.skill_goal.trim()) e.skill_goal = "Required";
      if (!form.sphere) e.sphere = "Select a sphere";
      if (wordCount(form.why_voci) > 100) e.why_voci = "Maximum 100 words";
    }
    if (s === 2 && !form.commitment) e.commitment = "You must confirm commitment";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep(2)) return;
    setPending(true);
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.set(k, String(v)));
    fd.set("commitment", form.commitment ? "on" : "");
    const res = await submitApplicationAction(fd);
    if (res.success) {
      showToast("Application submitted!", "success");
    } else if (res.error) {
      showToast(res.error, "error");
    }
    setResult(res);
    setPending(false);
  }

  if (result?.success) {
    return (
      <>
        <PageHero title="Application received" subtitle={`Reference ${result.ref}`} image={heroImage} />
        <div className="mx-auto max-w-lg px-4 py-12 text-center">
          <div className="rounded-3xl border border-[var(--voci-border)] bg-white p-10 shadow-lg">
            <CheckCircle className="mx-auto text-[var(--voci-success)]" size={48} />
            <h2 className="mt-4 font-display text-2xl font-bold text-[var(--voci-dark-blue)]">You&apos;re on the list</h2>
            <p className="mt-4 text-[var(--voci-muted)]">
              The Membership Review Committee will respond within <strong>7 business days</strong>.
            </p>
            <p className="mt-2 text-sm text-[var(--voci-muted)]">
              Save your reference: <strong className="text-[var(--voci-blue)]">{result.ref}</strong>
            </p>
            <Link href="/" className="mt-8 inline-block text-sm font-semibold text-[var(--voci-blue)] hover:underline">
              Return home
            </Link>
          </div>
          <p className="mt-6 text-xs text-[var(--voci-muted)]">
            <Link href="/privacy" className="hover:underline">Privacy policy</Link>
            {" · "}
            Questions? <Link href="/contact" className="hover:underline">Contact us</Link>
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero title="Member Application" subtitle={COHORT_COPY.applySubtitle} image={heroImage} />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <p className="mb-8 text-center text-sm text-[var(--voci-muted)]">
          Applications reviewed within 7 business days ·{" "}
          <Link href="/privacy" className="text-[var(--voci-blue)] hover:underline">
            Privacy policy
          </Link>
        </p>
        <div className="grid gap-10 lg:grid-cols-[1fr_340px] lg:items-start">
          <FormCard>
            <FormStepper steps={STEPS} current={step} />
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 0 && (
                <div className="space-y-4">
                  <FormField label="Full name" required error={errors.full_name}>
                    <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} placeholder="Your full name" />
                  </FormField>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Email" required error={errors.email}>
                      <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
                    </FormField>
                    <FormField label="Phone" required error={errors.phone}>
                      <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+254..." />
                    </FormField>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField label="Occupation">
                      <Input value={form.occupation} onChange={(e) => setForm({ ...form, occupation: e.target.value })} placeholder="Student, Teacher..." />
                    </FormField>
                    <FormField label="Organisation">
                      <Input value={form.organisation} onChange={(e) => setForm({ ...form, organisation: e.target.value })} placeholder="Institution / workplace" />
                    </FormField>
                  </div>
                  <FormField label="Location">
                    <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City / county" />
                  </FormField>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <FormField label="Short bio" hint="One paragraph about yourself">
                    <Textarea rows={3} value={form.background} onChange={(e) => setForm({ ...form, background: e.target.value })} />
                  </FormField>
                  <FormField label="Why VOCI?" error={errors.why_voci} hint={`${wordCount(form.why_voci)}/100 words`}>
                    <Textarea rows={4} value={form.why_voci} onChange={(e) => setForm({ ...form, why_voci: e.target.value })} />
                  </FormField>
                  <FormField label="One skill to develop" required error={errors.skill_goal}>
                    <Input value={form.skill_goal} onChange={(e) => setForm({ ...form, skill_goal: e.target.value })} placeholder="e.g. Public speaking" />
                  </FormField>
                  <FormField label="Sphere of influence" required error={errors.sphere}>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {SPHERES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, sphere: s })}
                          className={cn(
                            "rounded-xl border px-4 py-3 text-left text-sm font-semibold transition",
                            form.sphere === s
                              ? "border-[var(--voci-blue)] bg-[var(--voci-blue)]/10 text-[var(--voci-blue)]"
                              : "border-[var(--voci-border)] hover:border-[var(--voci-blue)]/40"
                          )}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </FormField>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <FormField label="Availability">
                    <Input value={form.availability} onChange={(e) => setForm({ ...form, availability: e.target.value })} placeholder="Weekdays, Evenings, Weekends" />
                  </FormField>
                  <FormField label="How did you hear about VOCI?">
                    <Input value={form.referrer} onChange={(e) => setForm({ ...form, referrer: e.target.value })} />
                  </FormField>
                  <label className={cn(
                    "flex items-start gap-3 rounded-2xl border p-4 text-sm",
                    errors.commitment ? "border-red-300 bg-red-50" : "border-[var(--voci-border)] bg-[var(--voci-light-blue)]/50"
                  )}>
                    <input
                      type="checkbox"
                      checked={form.commitment}
                      onChange={(e) => setForm({ ...form, commitment: e.target.checked })}
                      className="mt-1 h-5 w-5 rounded"
                    />
                    <span>I commit to active participation and confirm this information is accurate.</span>
                  </label>
                </div>
              )}

              {result?.error && <p className="text-sm text-[var(--voci-red)]">{result.error}</p>}

              <div className="flex gap-3 pt-2">
                {step > 0 && (
                  <Button type="button" variant="outline" onClick={back} className="flex-1">
                    Back
                  </Button>
                )}
                {step < STEPS.length - 1 ? (
                  <Button type="button" onClick={next} className="flex-1">
                    Continue
                  </Button>
                ) : (
                  <Button type="submit" disabled={pending} className="flex-1">
                    {pending ? "Submitting…" : "Submit application"}
                  </Button>
                )}
              </div>
            </form>
          </FormCard>
          <aside className="lg:sticky lg:top-24">
            <ApplyFaq />
          </aside>
        </div>
      </div>
    </>
  );
}
