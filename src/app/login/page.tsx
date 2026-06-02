import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/auth/login-form";
import { isDemoMode } from "@/lib/config";
import { DEMO_USERS } from "@/lib/constants";
import { BRAND } from "@/lib/content/brand";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Member Login",
  description: "Sign in to the VOCI Member & Leader Portal to access sessions, assignments, growth tracking, and community.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="flex min-h-screen">
      {/* Brand panel */}
      <div className="hidden w-1/2 flex-col justify-between bg-gradient-to-br from-[var(--voci-dark-blue)] to-[var(--voci-blue)] p-12 text-white lg:flex">
        <div>
          <Image src={BRAND.logo} alt="VOCI" width={56} height={56} className="rounded-full border-2 border-white/30" />
          <h1 className="mt-8 font-display text-4xl font-bold">Find your voice. Lead with purpose.</h1>
          <p className="mt-4 max-w-md text-white/80 leading-relaxed">
            The VOCI Member Portal is your hub for sessions, assignments, growth tracking, and community — all in one place.
          </p>
        </div>
        {isDemoMode && (
          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
            <p className="font-semibold text-[var(--voci-gold)]">Demo credentials</p>
            <p className="mt-3 text-sm text-white/90">Founder: {DEMO_USERS.founder.email}</p>
            <p className="text-sm text-white/90">Member: {DEMO_USERS.member.email}</p>
            <p className="mt-2 text-xs text-white/60">Password: voci-demo-2026</p>
          </div>
        )}
      </div>

      {/* Form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">
          <h2 className="font-display text-3xl font-bold text-[var(--voci-dark-blue)]">Sign in</h2>
          <p className="mt-2 text-sm text-[var(--voci-muted)]">VOCI Member & Leader Portal</p>
          <LoginForm next={next ?? "/portal"} />

          {isDemoMode && (
            <div className="mt-6 rounded-2xl border border-[var(--voci-gold)]/30 bg-[var(--voci-light-blue)] p-4 text-sm lg:hidden">
              <p className="font-semibold">Demo: founder@voci.demo / voci-demo-2026</p>
            </div>
          )}

          <p className="mt-8 text-center text-sm">
            <Link href="/" className="text-[var(--voci-blue)] hover:underline">← Back to home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
