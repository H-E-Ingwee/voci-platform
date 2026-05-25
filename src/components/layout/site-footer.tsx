import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/constants";
import { BRAND } from "@/lib/content/brand";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[var(--voci-dark-blue)] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Image src={BRAND.logo} alt="VOCI" width={72} height={72} className="rounded-full border-2 border-white" />
            <p className="mt-4 font-display text-lg font-bold">{SITE.fullName}</p>
            <p className="mt-2 text-sm italic text-white/80">{SITE.motto}</p>
          </div>
          <div>
            <p className="section-subtitle text-[var(--voci-gold)]">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              <li><Link href="/about" className="hover:text-[var(--voci-gold)]">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-[var(--voci-gold)]">Programs</Link></li>
              <li><Link href="/events" className="hover:text-[var(--voci-gold)]">Events</Link></li>
              <li><Link href="/cohort-report" className="hover:text-[var(--voci-gold)]">Cohort 1 Report</Link></li>
              <li><Link href="/leadership" className="hover:text-[var(--voci-gold)]">Leadership</Link></li>
            </ul>
          </div>
          <div>
            <p className="section-subtitle text-[var(--voci-gold)]">Get Involved</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              <li><Link href="/apply" className="hover:text-[var(--voci-gold)]">Apply — Cohort 2</Link></li>
              <li><Link href="/partner" className="hover:text-[var(--voci-gold)]">Partner with VOCI</Link></li>
              <li><Link href="/login" className="hover:text-[var(--voci-gold)]">Member Portal</Link></li>
              <li><Link href="/team" className="hover:text-[var(--voci-gold)]">Our Team</Link></li>
            </ul>
          </div>
          <div>
            <p className="section-subtitle text-[var(--voci-gold)]">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              <li>{SITE.email}</li>
              <li>{SITE.site}</li>
              <li>{SITE.phone}</li>
              <li>Murang&apos;a University of Technology, Kenya</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/terms" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
