"use client";

import { useState } from "react";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero title="Get in Touch with VOCI" subtitle="We're here to help you unlock your potential." />

      <section className="bg-[var(--voci-light-blue)] py-12">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader subtitle="CONTACT INFO" subtitleClass="text-[var(--voci-red)]" title="Reach Out to Our Team" />
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--voci-blue)] text-white text-xl">📍</div>
              <h4 className="font-display font-bold">Our Location</h4>
              <p className="mt-2 text-sm text-[var(--voci-gray-text)]">
                Murang&apos;a University of Technology, P.O Box 75-10200, Murang&apos;a, Kenya
              </p>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--voci-red)] text-white text-xl">📞</div>
              <h4 className="font-display font-bold">Call Us</h4>
              <p className="mt-2 text-sm">{SITE.phone}</p>
              <p className="text-xs text-[var(--voci-gray-text)]">Mon–Fri: 9:00 AM – 5:00 PM EAT</p>
            </div>
            <div className="rounded-xl bg-white p-6 text-center shadow-sm">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-lg bg-[var(--voci-gold)] text-white text-xl">✉</div>
              <h4 className="font-display font-bold">Email</h4>
              <a href={`mailto:${SITE.email}`} className="mt-2 block text-sm text-[var(--voci-blue)]">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-12">
        <SectionHeader subtitle="SEND A MESSAGE" title="Submit Your Inquiry" />
        {sent ? (
          <p className="text-center text-[var(--voci-blue)] font-semibold">Thank you — we will respond soon.</p>
        ) : (
          <form
            className="space-y-4 rounded-2xl bg-[var(--voci-light-blue)] p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <Input name="name" placeholder="Full name *" required className="rounded-full" />
            <Input name="email" type="email" placeholder="Email *" required className="rounded-full" />
            <Input name="phone" placeholder="Phone" className="rounded-full" />
            <Input name="subject" placeholder="Subject *" required className="rounded-full" />
            <Textarea name="message" placeholder="Your message *" required rows={5} />
            <Button type="submit" className="btn-pill w-full bg-[var(--voci-blue)]">
              Send Message
            </Button>
          </form>
        )}
      </section>
    </>
  );
}
