"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Profile } from "@/lib/types";
import { isStaff } from "@/lib/types";

const memberLinks = [
  { href: "/portal", label: "Dashboard" },
  { href: "/portal/sessions", label: "Sessions" },
  { href: "/portal/assignments", label: "Assignments" },
  { href: "/portal/hubs", label: "Hubs" },
  { href: "/portal/peer-groups", label: "Peer Groups" },
  { href: "/portal/growth", label: "My Growth" },
];

export function PortalNav({ profile }: { profile: Profile }) {
  const pathname = usePathname();
  const links = [...memberLinks];
  if (isStaff(profile.role)) {
    links.push({ href: "/admin", label: "Admin" });
  }

  return (
    <nav className="flex flex-wrap gap-1 border-b border-[var(--voci-navy)]/10 bg-white px-4 py-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            pathname === link.href || (link.href !== "/portal" && pathname.startsWith(link.href))
              ? "bg-[var(--voci-navy)] text-white"
              : "text-[var(--voci-navy)]/70 hover:bg-[var(--voci-cream)]"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
