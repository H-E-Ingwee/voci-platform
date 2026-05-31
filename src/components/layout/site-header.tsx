"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/constants";
import { BRAND, COHORT_COPY } from "@/lib/content/brand";
import { cn } from "@/lib/utils";

const navGroups = [
  {
    label: "About",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/team", label: "Team" },
      { href: "/leadership", label: "Leadership" },
    ],
  },
  {
    label: "Programs",
    links: [
      { href: "/programs", label: "Programs" },
      { href: "/events", label: "Events" },
      { href: "/cohort-report", label: COHORT_COPY.reportLabel },
    ],
  },
  {
    label: "Impact",
    links: [
      { href: "/impact", label: "Impact" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    label: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/partner", label: "Partner" },
      { href: "/resources", label: "Resources" },
    ],
  },
];

const hideStickyPaths = ["/apply", "/login"];

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    setExpanded(null);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const showStickyBar =
    showSticky && !hideStickyPaths.some((p) => pathname.startsWith(p));

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          transparent && isHome
            ? "absolute w-full bg-transparent hover:bg-[var(--voci-dark-blue)]/90"
            : "border-b border-white/10 bg-[var(--voci-dark-blue)] shadow-md"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src={BRAND.logo}
              alt="VOCI Logo"
              width={40}
              height={40}
              className="rounded-full border-2 border-white"
            />
            <span className="hidden font-display text-lg font-bold text-white sm:inline">{SITE.name}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white",
                pathname === "/" && "bg-white/15 text-white"
              )}
            >
              Home
            </Link>
            {navGroups.map((group) => (
              <div key={group.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {group.label}
                  <ChevronDown className="h-4 w-4 opacity-70" />
                </button>
                <div className="invisible absolute left-0 top-full z-50 min-w-[200px] rounded-xl border border-white/10 bg-[var(--voci-dark-blue)] py-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  {group.links.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block px-4 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white",
                        isActive(item.href) && "bg-white/10 text-white"
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link href="/apply" className="btn-pill bg-[var(--voci-red)] px-5 py-2 text-sm text-white">
              Join Us
            </Link>
            <Link
              href="/login"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[var(--voci-gold)] hover:text-white"
            >
              Portal
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-white hover:bg-white/10 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {open && (
          <nav className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-[var(--voci-dark-blue)] lg:hidden">
            <div className="space-y-1 px-4 py-4">
              <Link
                href="/"
                onClick={closeMenu}
                className={cn(
                  "block rounded-lg px-3 py-2.5 text-sm font-semibold text-white",
                  pathname === "/" ? "bg-white/15" : "hover:bg-white/10"
                )}
              >
                Home
              </Link>
              {navGroups.map((group) => (
                <div key={group.label}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-white/90 hover:bg-white/10"
                    onClick={() => setExpanded(expanded === group.label ? null : group.label)}
                    aria-expanded={expanded === group.label}
                  >
                    {group.label}
                    <ChevronDown
                      className={cn("h-4 w-4 transition-transform", expanded === group.label && "rotate-180")}
                    />
                  </button>
                  {expanded === group.label && (
                    <div className="ml-2 space-y-1 border-l border-white/10 py-1 pl-3">
                      {group.links.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={closeMenu}
                          className="block rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                <Link
                  href="/apply"
                  onClick={closeMenu}
                  className="btn-pill block w-full bg-[var(--voci-red)] py-3 text-center text-sm font-semibold text-white"
                >
                  Join Us — {COHORT_COPY.activeRecruitment}
                </Link>
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="block rounded-lg py-3 text-center text-sm font-semibold text-[var(--voci-gold)]"
                >
                  Portal Login
                </Link>
              </div>
            </div>
          </nav>
        )}
      </header>

      {showStickyBar && (
        <div className="sticky-mobile-cta fixed bottom-0 left-0 right-0 z-40 flex gap-2 border-t border-[var(--voci-border)] bg-white p-3 shadow-lg lg:hidden">
          <Link
            href="/apply"
            className="btn-pill flex-1 bg-[var(--voci-red)] py-3 text-center text-sm font-semibold text-white"
          >
            Apply
          </Link>
          <Link
            href="/login"
            className="flex-1 rounded-lg border-2 border-[var(--voci-blue)] py-3 text-center text-sm font-semibold text-[var(--voci-blue)]"
          >
            Portal
          </Link>
        </div>
      )}
    </>
  );
}
