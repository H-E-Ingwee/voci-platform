import Link from "next/link";
import { loginAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteHeader } from "@/components/layout/site-header";
import { DEMO_USERS } from "@/lib/constants";
import { isDemoMode } from "@/lib/config";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-md flex-1 px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-center">Sign in</h1>
        <p className="mt-2 text-center text-sm text-[var(--voci-navy)]/70">VOCI Member & Leader Portal</p>

        <form action={loginAction} className="mt-8 space-y-4">
          <input type="hidden" name="next" value={next ?? "/portal"} />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="password" type="password" placeholder="Password" required />
          <Button type="submit" className="w-full">
            Sign in
          </Button>
        </form>

        {isDemoMode && (
          <div className="mt-8 rounded-lg border border-[var(--voci-gold)]/40 bg-[var(--voci-cream)] p-4 text-sm">
            <p className="font-semibold text-[var(--voci-navy)]">Demo accounts</p>
            <p className="mt-2">Founder: {DEMO_USERS.founder.email}</p>
            <p>Member: {DEMO_USERS.member.email}</p>
            <p className="mt-1 text-[var(--voci-navy)]/60">Password: voci-demo-2026</p>
          </div>
        )}

        <p className="mt-6 text-center text-sm">
          <Link href="/" className="text-[var(--voci-navy)] hover:underline">← Back to home</Link>
        </p>
      </div>
    </>
  );
}
