"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/lib/constants";
import { BRAND } from "@/lib/content/brand";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/impact", label: "Impact" },
  { href: "/gallery", label: "Gallery" },
  { href: "/cohort-report", label: "Cohort 1" },
  { href: "/leadership", label: "Leadership" },
  { href: "/resources", label: "Resources" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        transparent && isHome
          ? "absolute w-full bg-transparent hover:bg-[var(--voci-dark-blue)]/90"
          : "border-b border-white/10 bg-[var(--voci-dark-blue)] shadow-md"
      )}
    >
      {/* Desktop & Tablet */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <Image
            src={BRAND.logo}
            alt="VOCI Logo"
            width={40}
            height={40}
            className="rounded-full border-2 border-white"
          />
          <span className="font-display text-lg font-bold text-white hidden sm:inline">{SITE.name}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-200 text-white/85 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--voci-gold)]",
                pathname === item.href && "bg-white/15 text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/apply"
            className="btn-pill bg-[var(--voci-red)] px-5 py-2 text-sm text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--voci-red)]"
          >
            Join Us
          </Link>
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--voci-gold)] hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--voci-gold)]"
          >
            Portal
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="text-white lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {open && (
        <nav className={cn(
          "border-t border-white/10 bg-[var(--voci-dark-blue)] lg:hidden animate-slide-up",
          "max-h-96 overflow-y-auto"
        )}>
          <div className="px-4 py-4 space-y-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block px-3 py-2.5 rounded-lg text-white font-semibold text-sm transition-all duration-200",
                  pathname === item.href
                    ? "bg-white/15 text-white"
                    : "hover:bg-white/10"
                )}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="border-t border-white/10 pt-4 mt-4 space-y-2">
              <Link
                href="/apply"
                className="btn-pill block w-full bg-[var(--voci-red)] px-5 py-3 text-sm text-white text-center font-semibold transition-all duration-200"
                onClick={closeMenu}
              >
                Join Us
              </Link>
              <Link
                href="/login"
                className="block px-3 py-3 rounded-lg text-center text-[var(--voci-gold)] font-semibold hover:bg-white/10 transition-colors duration-200"
                onClick={closeMenu}
              >
                Portal Login
              </Link>
            </div>
          </div>
        </nav>
      )}

      {/* Mobile Sticky CTA (only show on mobile when scrolled down) */}
      <style jsx>{`
        @media (max-width: 1023px) {
          .sticky-mobile-cta {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            z-index: 40;
            display: none;
          }
          .sticky-mobile-cta.show {
            display: block;
          }
        }
      `}</style>
    </header>
  );
}
