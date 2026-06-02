import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { SITE } from "@/lib/constants";
import { BRAND, COHORT_COPY, SOCIAL_LINKS } from "@/lib/content/brand";
import { FOOTER_EXPLORE, FOOTER_GET_INVOLVED } from "@/lib/content/site-nav";
import { FooterNewsletter } from "@/components/layout/footer-newsletter";

const SOCIAL = [
  { label: "Instagram", href: SOCIAL_LINKS.instagram, Icon: Instagram },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, Icon: Linkedin },
  { label: "YouTube", href: SOCIAL_LINKS.youtube, Icon: Youtube },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[var(--voci-dark-blue)] text-white">
      <div className="border-b border-white/10 bg-[var(--voci-blue)]/20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6">
          <div>
            <p className="font-display text-lg font-bold">MUT × VOCI Partnership</p>
            <p className="text-sm text-white/80">
              {COHORT_COPY.trainedStat} leaders trained · Now recruiting {COHORT_COPY.activeRecruitment}
            </p>
          </div>
          <Link
            href="/apply"
            className="btn-pill bg-[var(--voci-gold)] px-6 py-2.5 text-sm font-semibold text-[var(--voci-dark-blue)]"
          >
            Apply for {COHORT_COPY.activeRecruitment}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Image src={BRAND.logo} alt="VOCI" width={72} height={72} className="rounded-full border-2 border-white" />
            <p className="mt-4 font-display text-lg font-bold">{SITE.fullName}</p>
            <p className="mt-2 text-sm italic text-white/80">{SITE.motto}</p>
            <div className="mt-4 flex gap-3">
              {SOCIAL.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[var(--voci-gold)] hover:text-[var(--voci-dark-blue)]"
                >
                  <s.Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="section-subtitle text-[var(--voci-gold)]">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              {FOOTER_EXPLORE.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[var(--voci-gold)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="section-subtitle text-[var(--voci-gold)]">Get Involved</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              {FOOTER_GET_INVOLVED.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[var(--voci-gold)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="section-subtitle text-[var(--voci-gold)]">Stay connected</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-[var(--voci-gold)]">
                  {SITE.email}
                </a>
              </li>
              <li>{SITE.site}</li>
              <li>{SITE.phone}</li>
              <li>Murang&apos;a University of Technology, Kenya</li>
            </ul>
            <FooterNewsletter />
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {SITE.fullName}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
