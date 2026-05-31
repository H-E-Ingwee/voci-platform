"use client";

import Link from "next/link";
import Image from "next/image";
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
  BookOpen,
  MessageSquare,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/content/brand";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

export type AdminNavBadges = {
  pendingApplications?: number;
  unreadMessages?: number;
};

type NavLinkDef = {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  badgeKey?: keyof AdminNavBadges;
};

const navGroups: Array<{ title: string; links: NavLinkDef[] }> = [
  {
    title: "Operations",
    links: [
      { href: "/admin", label: "Overview", icon: LayoutDashboard },
      { href: "/admin/applications", label: "Applications", icon: FileText, badgeKey: "pendingApplications" },
      { href: "/admin/messages", label: "Messages", icon: Mail, badgeKey: "unreadMessages" },
      { href: "/admin/sessions", label: "Sessions", icon: Calendar },
      { href: "/admin/attendance", label: "Attendance", icon: CheckSquare },
      { href: "/admin/assignments", label: "Grading", icon: ClipboardCheck },
      { href: "/admin/members", label: "Members", icon: Users },
    ],
  },
  {
    title: "Community",
    links: [
      { href: "/admin/hubs", label: "Hubs", icon: MessageSquare },
      { href: "/admin/peer-groups", label: "Peer Groups", icon: Users },
    ],
  },
  {
    title: "Content",
    links: [
      { href: "/admin/resources", label: "Resources", icon: BookOpen },
      { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
      { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
      { href: "/admin/partners", label: "Partners", icon: Handshake },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
    ],
  },
  {
    title: "Reports",
    links: [
      { href: "/admin/voice-levels", label: "Voice Levels", icon: Mic },
      { href: "/admin/impact", label: "Impact", icon: BarChart3 },
      { href: "/admin/audit", label: "Audit Log", icon: ScrollText },
    ],
  },
];

function AdminNavLink({
  href,
  label,
  icon: Icon,
  pathname,
  onClick,
  badge,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  pathname: string;
  onClick?: () => void;
  badge?: number;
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
      <span className="flex-1">{label}</span>
      {badge != null && badge > 0 && (
        <span className="rounded-full bg-[var(--voci-red)] px-2 py-0.5 text-[10px] font-bold text-white">
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </Link>
  );
}

function NavSection({
  title,
  links,
  pathname,
  badges,
  onNavigate,
}: {
  title: string;
  links: NavLinkDef[];
  pathname: string;
  badges?: AdminNavBadges;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1">
      <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-white/40">{title}</p>
      {links.map((l) => (
        <AdminNavLink
          key={l.href}
          href={l.href}
          label={l.label}
          icon={l.icon}
          pathname={pathname}
          onClick={onNavigate}
          badge={l.badgeKey && badges ? badges[l.badgeKey] : undefined}
        />
      ))}
    </div>
  );
}

export function AdminShell({ badges, children }: { badges?: AdminNavBadges; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col bg-[var(--voci-dark-blue)] lg:flex">
        <div className="border-b border-white/10 p-4">
          <Link href="/admin" className="flex items-center gap-2">
            <Image src={BRAND.logo} alt="VOCI" width={36} height={36} className="rounded-full border border-white/30" />
            <div>
              <p className="font-display text-sm font-bold text-[var(--voci-gold)]">VOCI Admin</p>
              <p className="text-[10px] text-white/50">Operations console</p>
            </div>
          </Link>
          <Link href="/portal" className="mt-2 block text-[10px] text-white/50 hover:text-white">
            ← Back to Portal
          </Link>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto p-4">
          {navGroups.map((g) => (
            <NavSection key={g.title} title={g.title} links={g.links} pathname={pathname} badges={badges} />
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
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col overflow-y-auto bg-[var(--voci-dark-blue)] p-4">
            <div className="mb-4 flex justify-between text-white">
              <span className="font-display font-bold text-[var(--voci-gold)]">Admin</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close admin menu">
                <X size={24} />
              </button>
            </div>
            {navGroups.map((g) => (
              <NavSection
                key={g.title}
                title={g.title}
                links={g.links}
                pathname={pathname}
                badges={badges}
                onNavigate={() => setOpen(false)}
              />
            ))}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col bg-[var(--voci-light-blue)]">
        <header className="flex items-center gap-3 border-b border-[var(--voci-border)] bg-white px-4 py-3 lg:hidden">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open admin menu">
            <Menu size={22} />
          </button>
          <span className="font-display font-bold text-[var(--voci-dark-blue)]">VOCI Admin</span>
        </header>
        <main className="flex-1 px-4 py-8 lg:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
