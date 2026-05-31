"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Calendar,
  CheckSquare,
  ClipboardCheck,
  Mic,
  BarChart3,
  ImageIcon,
  Handshake,
  Users,
  Megaphone,
  MessageSquareQuote,
  ScrollText,
  LogOut,
  Menu,
  Mail,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

const adminLinks = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/sessions", label: "Sessions", icon: Calendar },
  { href: "/admin/attendance", label: "Attendance", icon: CheckSquare },
  { href: "/admin/assignments", label: "Grading", icon: ClipboardCheck },
  { href: "/admin/voice-levels", label: "Voice Levels", icon: Mic },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/partners", label: "Partners", icon: Handshake },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/members", label: "Members", icon: Users },
  { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
  { href: "/admin/audit", label: "Audit Log", icon: ScrollText },
  { href: "/admin/impact", label: "Impact", icon: BarChart3 },
];

function AdminNavLink({
  href,
  label,
  icon: Icon,
  pathname,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  pathname: string;
  onClick?: () => void;
}) {
  const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
        active ? "bg-[var(--voci-gold)]/20 text-[var(--voci-gold)]" : "text-white/70 hover:bg-white/10 hover:text-white"
      )}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col bg-[var(--voci-dark-blue)] lg:flex">
        <div className="border-b border-white/10 p-4">
          <Link href="/admin" className="font-display text-lg font-bold text-[var(--voci-gold)]">
            VOCI Admin
          </Link>
          <Link href="/portal" className="mt-1 block text-xs text-white/50 hover:text-white">
            ← Back to Portal
          </Link>
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {adminLinks.map((l) => (
            <AdminNavLink key={l.href} {...l} pathname={pathname} />
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <form action={logoutAction}>
            <Button type="submit" variant="ghost" size="sm" className="w-full justify-start gap-2 text-white/70 hover:text-white">
              <LogOut size={16} /> Sign out
            </Button>
          </form>
        </div>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col bg-[var(--voci-dark-blue)] p-4">
            <div className="mb-4 flex justify-between text-white">
              <span className="font-display font-bold text-[var(--voci-gold)]">Admin</span>
              <button type="button" onClick={() => setOpen(false)}><X size={24} /></button>
            </div>
            {adminLinks.map((l) => (
              <AdminNavLink key={l.href} {...l} pathname={pathname} onClick={() => setOpen(false)} />
            ))}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col bg-[var(--voci-light-blue)]">
        <header className="flex items-center gap-3 border-b border-[var(--voci-border)] bg-white px-4 py-3 lg:hidden">
          <button type="button" onClick={() => setOpen(true)} aria-label="Menu"><Menu size={22} /></button>
          <span className="font-display font-bold text-[var(--voci-dark-blue)]">VOCI Admin</span>
        </header>
        <main className="flex-1 px-4 py-8 lg:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
