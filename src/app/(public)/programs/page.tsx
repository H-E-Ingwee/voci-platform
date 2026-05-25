import Link from "next/link";
import { Card, CardTitle } from "@/components/ui/card";
import { PROGRAMS } from "@/lib/constants";

export default function ProgramsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Programs</h1>
      <p className="mt-4 max-w-2xl text-[var(--voci-navy)]/80">
        Five program sectors united by VOCI&apos;s core pillars, values, and brand identity.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {PROGRAMS.map((p) => (
          <Card key={p.slug} className="flex flex-col">
            <CardTitle>{p.title}</CardTitle>
            <p className="mt-2 text-sm font-medium text-[var(--voci-gold)]">{p.theme}</p>
            <p className="mt-2 text-sm text-[var(--voci-navy)]/70">{p.delivery}</p>
            <ul className="mt-4 flex-1 space-y-1 text-sm">
              {p.modules.map((m) => (
                <li key={m} className="text-[var(--voci-navy)]/80">• {m}</li>
              ))}
            </ul>
            <Link
              href="/partner"
              className="mt-4 text-sm font-semibold text-[var(--voci-navy)] hover:text-[var(--voci-gold)]"
            >
              Request partnership →
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
