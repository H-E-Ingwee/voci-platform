import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { isStaff } from "@/lib/types";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

const adminNav = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/applications", label: "Applications" },
  { href: "/admin/sessions", label: "Sessions" },
  { href: "/admin/attendance", label: "Attendance" },
  { href: "/admin/assignments", label: "Grading" },
  { href: "/admin/voice-levels", label: "Voice Levels" },
  { href: "/admin/impact", label: "Impact" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile || !isStaff(profile.role)) redirect("/login?next=/admin");

  return (
    <div className="min-h-screen bg-[var(--voci-navy)] text-white">
      <header className="border-b border-white/10 px-4 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/admin" className="font-display font-bold text-[var(--voci-gold)]">
            VOCI Admin
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/portal" className="text-sm opacity-80 hover:opacity-100">Portal</Link>
            <form action={logoutAction}>
              <Button type="submit" variant="ghost" size="sm" className="text-white">Sign out</Button>
            </form>
          </div>
        </div>
      </header>
      <nav className="flex flex-wrap gap-1 border-b border-white/10 px-4 py-2">
        {adminNav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-lg px-3 py-2 text-sm hover:bg-white/10"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}
