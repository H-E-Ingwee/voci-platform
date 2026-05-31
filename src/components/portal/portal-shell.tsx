"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  ClipboardList,
  Users,
  UserCircle,
  TrendingUp,
  Bell,
  Shield,
  LogOut,
  Menu,
  X,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Profile } from "@/lib/types";
import { isStaff } from "@/lib/types";
import { BRAND } from "@/lib/content/brand";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

const learnLinks = [
  { href: "/portal", label: "Dashboard", icon: LayoutDashboard },
  { href: "/portal/sessions", label: "Sessions", icon: Calendar },
  { href: "/portal/resources", label: "Resources", icon: BookOpen },
];

const doLinks = [
  { href: "/portal/assignments", label: "Assignments", icon: ClipboardList },
  { href: "/portal/hubs", label: "Hubs", icon: Users },
  { href: "/portal/peer-groups", label: "Peer Groups", icon: UserCircle },
];

const growLinks = [{ href: "/portal/growth", label: "My Growth", icon: TrendingUp }];

const accountLinks = [
  { href: "/portal/profile", label: "Profile", icon: UserCircle },
  { href: "/portal/notifications", label: "Notifications", icon: Bell },
];

const mobileNav = [
  { href: "/portal", label: "Home", icon: LayoutDashboard },
  { href: "/portal/sessions", label: "Sessions", icon: Calendar },
  { href: "/portal/assignments", label: "Tasks", icon: ClipboardList },
  { href: "/portal/hubs", label: "Hubs", icon: Users },
  { href: "/portal/profile", label: "More", icon: MoreHorizontal },
];

function NavLink({
  href,
  label,
  icon: Icon,
  pathname,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  pathname: string;
  onClick?: () => void;
}) {
  const active =
    href === "/portal"
      ? pathname === "/portal"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
        active
          ? "bg-[var(--voci-blue)] text-white"
          : "text-white/75 hover:bg-white/10 hover:text-white"
      )}
    >
      <Icon size={18} />
      {label}
    </Link>
  );
}

function NavGroup({
  title,
  links,
  pathname,
  onNavigate,
}: {
  title: string;
  links: typeof learnLinks;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="space-y-1">
      <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-white/40">{title}</p>
      {links.map((l) => (
        <NavLink key={l.href} {...l} pathname={pathname} onClick={onNavigate} />
      ))}
    </div>
  );
}

export function PortalShell({
  profile,
  cohortName,
  children,
}: {
  profile: Profile;
  cohortName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--voci-light-blue)]">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col bg-[var(--voci-dark-blue)] lg:flex">
        <div className="border-b border-white/10 p-4">
          <Link href="/portal" className="flex items-center gap-2">
            <Image src={BRAND.logo} alt="VOCI" width={36} height={36} className="rounded-full border border-white/30" />
            <div>
              <p className="font-display text-sm font-bold text-white">VOCI Portal</p>
              <p className="text-[10px] text-white/50">{cohortName}</p>
            </div>
          </Link>
        </div>
        <nav className="flex-1 space-y-6 overflow-y-auto p-4">
          <NavGroup title="Learn" links={learnLinks} pathname={pathname} />
          <NavGroup title="Do" links={doLinks} pathname={pathname} />
          <NavGroup title="Grow" links={growLinks} pathname={pathname} />
          <NavGroup title="Account" links={accountLinks} pathname={pathname} />
          {isStaff(profile.role) && (
            <NavGroup
              title="Staff"
              links={[{ href: "/admin", label: "Admin", icon: Shield }]}
              pathname={pathname}
            />
          )}
        </nav>
        <div className="border-t border-white/10 p-4">
          <p className="truncate text-sm font-semibold text-white">{profile.full_name}</p>
          <p className="truncate text-xs text-white/50">{profile.email}</p>
          <form action={logoutAction} className="mt-3">
            <Button type="submit" variant="ghost" size="sm" className="w-full justify-start gap-2 text-white/70 hover:text-white">
              <LogOut size={16} /> Sign out
            </Button>
          </form>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col bg-[var(--voci-dark-blue)]">
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <span className="font-display font-bold text-white">Menu</span>
              <button type="button" onClick={() => setSidebarOpen(false)} className="text-white">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 space-y-6 overflow-y-auto p-4">
              <NavGroup title="Learn" links={learnLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
              <NavGroup title="Do" links={doLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
              <NavGroup title="Grow" links={growLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
              <NavGroup title="Account" links={accountLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
            </nav>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-40 flex items-center justify-between gap-4 border-b border-[var(--voci-border)] bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <button type="button" className="lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <Menu size={22} className="text-[var(--voci-dark-blue)]" />
            </button>
            <span className="hidden rounded-full bg-[var(--voci-gold)]/15 px-3 py-1 text-xs font-bold text-[var(--voci-gold)] sm:inline">
              {cohortName}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/portal/notifications"
              className="relative rounded-lg p-2 text-[var(--voci-dark-blue)] hover:bg-[var(--voci-light-blue)]"
            >
              <Bell size={20} />
            </Link>
            <Link href="/portal/profile" className="hidden items-center gap-2 rounded-lg px-3 py-1.5 hover:bg-[var(--voci-light-blue)] sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--voci-blue)] text-xs font-bold text-white">
                {profile.full_name.charAt(0)}
              </div>
              <span className="text-sm font-semibold text-[var(--voci-dark-blue)]">{profile.full_name.split(" ")[0]}</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 pb-24 lg:pb-8 lg:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>

        {/* Mobile bottom nav */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-[var(--voci-border)] bg-white lg:hidden">
          {mobileNav.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/portal"
                ? pathname === "/portal"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold",
                  active ? "text-[var(--voci-blue)]" : "text-[var(--voci-muted)]"
                )}
              >
                <Icon size={20} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
