import Link from "next/link";
import { SITE } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--voci-navy)]/10 bg-[var(--voci-navy)] text-[var(--voci-cream)]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-serif text-xl font-bold text-[var(--voci-gold)]">{SITE.fullName}</p>
            <p className="mt-2 text-sm italic opacity-90">{SITE.motto}</p>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--voci-gold)]">Explore</p>
            <ul className="space-y-1 text-sm opacity-90">
              <li><Link href="/programs" className="hover:text-[var(--voci-gold)]">Programs</Link></li>
              <li><Link href="/apply" className="hover:text-[var(--voci-gold)]">Apply</Link></li>
              <li><Link href="/partner" className="hover:text-[var(--voci-gold)]">Partner with VOCI</Link></li>
              <li><Link href="/portal" className="hover:text-[var(--voci-gold)]">Member Portal</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-[var(--voci-gold)]">Contact</p>
            <p className="text-sm opacity-90">{SITE.email}</p>
            <p className="text-sm opacity-90">{SITE.site}</p>
            <p className="text-sm opacity-90">{SITE.phone}</p>
          </div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-6 text-center text-xs opacity-70">
          © {new Date().getFullYear()} {SITE.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
