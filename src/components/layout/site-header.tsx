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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors",
        transparent && isHome
          ? "absolute w-full bg-transparent"
          : "border-b border-white/10 bg-[var(--voci-dark-blue)] shadow-md"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={BRAND.logo}
            alt="VOCI Logo"
            width={40}
            height={40}
            className="rounded-full border-2 border-white"
          />
          <span className="font-display text-lg font-bold text-white">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold text-white/85 hover:bg-white/10 hover:text-white",
                pathname === item.href && "bg-white/15 text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/apply"
            className="btn-pill ml-2 bg-[var(--voci-red)] px-5 py-2 text-sm text-white"
          >
            Join Us
          </Link>
          <Link
            href="/login"
            className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--voci-gold)] hover:text-white"
          >
            Portal
          </Link>
        </nav>

        <button
          type="button"
          className="text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-[var(--voci-dark-blue)] px-4 py-4 lg:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-2 text-white"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/apply" className="btn-pill mt-3 inline-block bg-[var(--voci-red)] px-5 py-2 text-sm text-white" onClick={() => setOpen(false)}>
            Join Us
          </Link>
        </nav>
      )}
    </header>
  );
}
