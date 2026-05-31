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
  Contact,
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
  { href: "/portal/directory", label: "Directory", icon: Contact },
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
  { href: "__more__", label: "More", icon: MoreHorizontal },
];

const moreSheetGroups = [
  { title: "Learn", links: learnLinks },
  { title: "Do", links: doLinks },
  { title: "Grow", links: growLinks },
  { title: "Account", links: accountLinks },
];

function NavLink({
  href,
  label,
  icon: Icon,
  pathname,
  onClick,
  badge,
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  pathname: string;
  onClick?: () => void;
  badge?: number;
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
      <span className="flex-1">{label}</span>
      {badge != null && badge > 0 && (
        <span className="rounded-full bg-[var(--voci-red)] px-2 py-0.5 text-[10px] font-bold text-white">
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </Link>
  );
}

function NavGroup({
  title,
  links,
  pathname,
  onNavigate,
  unreadCount,
}: {
  title: string;
  links: typeof learnLinks;
  pathname: string;
  onNavigate?: () => void;
  unreadCount?: number;
}) {
  return (
    <div className="space-y-1">
      <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-white/40">{title}</p>
      {links.map((l) => (
        <NavLink
          key={l.href}
          {...l}
          pathname={pathname}
          onClick={onNavigate}
          badge={l.href === "/portal/notifications" ? unreadCount : undefined}
        />
      ))}
    </div>
  );
}

export function PortalShell({
  profile,
  cohortName,
  unreadCount = 0,
  children,
}: {
  profile: Profile;
  cohortName: string;
  unreadCount?: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const moreActive = ["/portal/profile", "/portal/notifications", "/portal/growth", "/portal/resources", "/portal/peer-groups", "/portal/directory"].some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );

  return (
    <div className="flex min-h-screen bg-[var(--voci-light-blue)]">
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
          <NavGroup title="Account" links={accountLinks} pathname={pathname} unreadCount={unreadCount} />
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

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col bg-[var(--voci-dark-blue)]">
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <span className="font-display font-bold text-white">Menu</span>
              <button type="button" onClick={() => setSidebarOpen(false)} className="text-white" aria-label="Close menu">
                <X size={24} />
              </button>
            </div>
            <nav className="flex-1 space-y-6 overflow-y-auto p-4">
              <NavGroup title="Learn" links={learnLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
              <NavGroup title="Do" links={doLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
              <NavGroup title="Grow" links={growLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} />
              <NavGroup title="Account" links={accountLinks} pathname={pathname} onNavigate={() => setSidebarOpen(false)} unreadCount={unreadCount} />
            </nav>
          </aside>
        </div>
      )}

      {moreOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMoreOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">More</span>
              <button type="button" onClick={() => setMoreOpen(false)} aria-label="Close more menu">
                <X size={24} />
              </button>
            </div>
            {moreSheetGroups.map((group) => (
              <div key={group.title} className="mb-6">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[var(--voci-muted)]">{group.title}</p>
                <div className="space-y-1">
                  {group.links.map(({ href, label, icon: Icon }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[var(--voci-dark-blue)] hover:bg-[var(--voci-light-blue)]"
                    >
                      <Icon size={18} className="text-[var(--voci-blue)]" />
                      {label}
                      {href === "/portal/notifications" && unreadCount > 0 && (
                        <span className="ml-auto rounded-full bg-[var(--voci-red)] px-2 py-0.5 text-[10px] font-bold text-white">
                          {unreadCount}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            {isStaff(profile.role) && (
              <Link
                href="/admin"
                onClick={() => setMoreOpen(false)}
                className="flex items-center gap-3 rounded-xl bg-[var(--voci-dark-blue)] px-3 py-3 text-sm font-semibold text-white"
              >
                <Shield size={18} /> Admin console
              </Link>
            )}
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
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
              aria-label={unreadCount > 0 ? `${unreadCount} unread notifications` : "Notifications"}
            >
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--voci-red)] px-1 text-[9px] font-bold text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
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

        <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-[var(--voci-border)] bg-white lg:hidden">
          {mobileNav.map(({ href, label, icon: Icon }) => {
            const isMore = href === "__more__";
            const active = isMore
              ? moreActive
              : href === "/portal"
                ? pathname === "/portal"
                : pathname === href || pathname.startsWith(`${href}/`);

            if (isMore) {
              return (
                <button
                  key={href}
                  type="button"
                  onClick={() => setMoreOpen(true)}
                  className={cn(
                    "flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold",
                    active ? "text-[var(--voci-blue)]" : "text-[var(--voci-muted)]"
                  )}
                >
                  <Icon size={20} />
                  {label}
                </button>
              );
            }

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
