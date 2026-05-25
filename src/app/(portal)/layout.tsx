import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import { PortalNav } from "@/components/layout/portal-nav";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const profile = await getCurrentProfile();
  if (!profile) redirect("/login?next=/portal");

  return (
    <div className="min-h-screen bg-[var(--voci-cream)]">
      <header className="border-b bg-white px-4 py-3">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/portal" className="font-display font-bold text-[var(--voci-navy)]">
            VOCI Portal
          </Link>
          <div className="flex items-center gap-3">
            <span className="text-sm text-[var(--voci-navy)]/70">{profile.full_name}</span>
            <form action={logoutAction}>
              <Button type="submit" variant="ghost" size="sm">Sign out</Button>
            </form>
          </div>
        </div>
      </header>
      <PortalNav profile={profile} />
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}
