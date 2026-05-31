"use client";

import { useState } from "react";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormCard } from "@/components/ui/form-card";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { submitContactAction } from "@/app/actions/contact";
import { MapPin, Phone, Mail } from "lucide-react";
import { showToast } from "@/components/ui/toast";

const SUBJECTS = [
  "General inquiry",
  "Membership / Application",
  "Partnership",
  "Events & speaking",
  "Media & press",
  "Other",
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero title="Get in Touch with VOCI" subtitle="We're here to help you unlock your potential." />

      <section className="bg-[var(--voci-light-blue)] py-12">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader subtitle="CONTACT INFO" subtitleClass="text-[var(--voci-red)]" title="Reach Out to Our Team" />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--voci-blue)] text-white">
                <MapPin className="h-7 w-7" />
              </div>
              <h4 className="font-display font-bold">Our Location</h4>
              <p className="mt-2 text-sm text-[var(--voci-gray-text)]">
                Murang&apos;a University of Technology, P.O Box 75-10200, Murang&apos;a, Kenya
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--voci-red)] text-white">
                <Phone className="h-7 w-7" />
              </div>
              <h4 className="font-display font-bold">Call Us</h4>
              <p className="mt-2 text-sm">{SITE.phone}</p>
              <p className="text-xs text-[var(--voci-gray-text)]">Mon–Fri: 9:00 AM – 5:00 PM EAT</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-[var(--voci-gold)] text-white">
                <Mail className="h-7 w-7" />
              </div>
              <h4 className="font-display font-bold">Email</h4>
              <a href={`mailto:${SITE.email}`} className="mt-2 block text-sm text-[var(--voci-blue)]">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader subtitle="SEND A MESSAGE" title="Submit Your Inquiry" className="mb-6" />
            <p className="text-[var(--voci-muted)]">
              Whether you&apos;re interested in joining Cohort 2, partnering with us, or learning more about our programmes — we&apos;d love to hear from you.
            </p>
          </div>
          {sent ? (
            <FormCard className="text-center">
              <p className="text-lg font-semibold text-[var(--voci-blue)]">Thank you — we will respond soon.</p>
            </FormCard>
          ) : (
            <FormCard>
              <form
                className="space-y-4"
                onSubmit={async (e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const res = await submitContactAction(fd);
                  if (res.success) {
                    setSent(true);
                    showToast("Message sent!", "success");
                  } else {
                    showToast(res.error ?? "Failed", "error");
                  }
                }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Full name" required>
                    <Input name="name" placeholder="Your name" required />
                  </FormField>
                  <FormField label="Email" required>
                    <Input name="email" type="email" placeholder="you@email.com" required />
                  </FormField>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField label="Phone">
                    <Input name="phone" placeholder="+254..." />
                  </FormField>
                  <FormField label="Subject" required>
                    <Select name="subject" required defaultValue="">
                      <option value="" disabled>Select subject</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </Select>
                  </FormField>
                </div>
                <FormField label="Message" required>
                  <Textarea name="message" placeholder="Your message" required rows={5} />
                </FormField>
                <Button type="submit" className="btn-pill w-full bg-[var(--voci-blue)]">
                  Send Message
                </Button>
              </form>
            </FormCard>
          )}
        </div>
      </section>
    </>
  );
}
