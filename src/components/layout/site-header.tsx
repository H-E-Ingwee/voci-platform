import Link from "next/link";
import { SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/events", label: "Events" },
  { href: "/resources", label: "Resources" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--voci-navy)]/10 bg-[var(--voci-cream)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--voci-navy)] text-lg font-bold text-[var(--voci-gold)]">
            V
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold text-[var(--voci-navy)]">{SITE.name}</span>
            <span className="hidden text-xs text-[var(--voci-navy)]/70 sm:block">Voice of Change Initiative</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--voci-navy)]/80 hover:text-[var(--voci-navy)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/partner" className="hidden text-sm font-medium text-[var(--voci-navy)] sm:block">
            Partner
          </Link>
          <Link href="/apply">
            <Button size="sm">Apply</Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="sm">
              Sign in
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
