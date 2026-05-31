"use client";

import { useState } from "react";
import { submitPartnerAction } from "@/app/actions/partner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { PageHero } from "@/components/marketing/page-hero";
import { PartnersMarquee } from "@/components/marketing/partners-marquee";
import { showToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { Handshake, Building2, GraduationCap, Heart, Briefcase, Users } from "lucide-react";

const ORG_TYPES = [
  "University / School",
  "CBO / NGO",
  "Corporate",
  "Faith institution",
  "Professional network",
  "Other",
];

const INTENTS = [
  { value: "Programme delivery", label: "Programme delivery", icon: GraduationCap },
  { value: "Sponsorship / funding", label: "Sponsorship", icon: Handshake },
  { value: "Mentorship / YPN", label: "Mentorship", icon: Users },
  { value: "Venue / logistics", label: "Venue & logistics", icon: Building2 },
  { value: "Advocacy coalition", label: "Advocacy", icon: Heart },
];

export default function PartnerPage() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [orgType, setOrgType] = useState("");
  const [intent, setIntent] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!orgType || !intent) {
      setError("Please select organisation type and partnership intent");
      return;
    }
    setPending(true);
    const fd = new FormData(e.currentTarget);
    fd.set("org_type", orgType);
    fd.set("intent", intent);
    const res = await submitPartnerAction(fd);
    if (res.success) {
      showToast("Inquiry sent!", "success");
      setDone(true);
    } else {
      setError(res.error ?? "Failed");
      showToast(res.error ?? "Failed", "error");
    }
    setPending(false);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">Thank you</h1>
        <p className="mt-4 text-[var(--voci-muted)]">Our partnerships team will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <>
      <PageHero
        title="Partner with VOCI"
        subtitle="Institutions, CBOs, corporates, and young professional networks — build transformative impact together."
      />
      <PartnersMarquee title="TRUSTED BY" />
      <div className="mx-auto max-w-2xl px-4 py-12">
        <FormCard title="Partnership inquiry" subtitle="Tell us about your organisation and vision">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Organisation name" required>
                <Input name="org_name" placeholder="Organisation name" required />
              </FormField>
              <FormField label="Contact name" required>
                <Input name="contact_name" placeholder="Contact name" required />
              </FormField>
              <FormField label="Email" required>
                <Input name="email" type="email" placeholder="Email" required />
              </FormField>
              <FormField label="Phone">
                <Input name="phone" placeholder="Phone" />
              </FormField>
            </div>

            <FormField label="Organisation type" required>
              <div className="flex flex-wrap gap-2">
                {ORG_TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setOrgType(t)}
                    className={cn(
                      "rounded-full px-4 py-2 text-sm font-semibold transition",
                      orgType === t
                        ? "bg-[var(--voci-dark-blue)] text-white"
                        : "bg-[var(--voci-light-blue)] text-[var(--voci-dark-blue)] hover:bg-[var(--voci-blue)]/20"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </FormField>

            <FormField label="Partnership intent" required>
              <div className="grid gap-3 sm:grid-cols-2">
                {INTENTS.map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setIntent(value)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-4 text-left transition",
                      intent === value
                        ? "border-[var(--voci-blue)] bg-[var(--voci-blue)]/10"
                        : "border-[var(--voci-border)] hover:border-[var(--voci-blue)]/40"
                    )}
                  >
                    <Icon size={20} className="text-[var(--voci-blue)]" />
                    <span className="text-sm font-semibold">{label}</span>
                  </button>
                ))}
              </div>
            </FormField>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label="Geography / county">
                <Input name="geography" placeholder="County or region" />
              </FormField>
            </div>

            <FormField label="Partnership vision">
              <Textarea name="message" placeholder="Tell us about your partnership vision" rows={4} />
            </FormField>

            {error && <p className="text-sm text-[var(--voci-red)]">{error}</p>}
            <Button type="submit" disabled={pending} className="w-full">
              {pending ? "Sending…" : "Submit inquiry"}
            </Button>
          </form>
        </FormCard>
      </div>
    </>
  );
}
