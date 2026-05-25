import { Card } from "@/components/ui/card";
import Link from "next/link";

const resources = [
  { title: "The Assignment — Reading Challenge", type: "Book", access: "Members" },
  { title: "VOCI Policy Framework", type: "Governance", access: "Members" },
  { title: "Session 2: Power of Words — Recap Notes", type: "Curriculum", access: "Members" },
  { title: "Personal Vision Worksheet", type: "Tool", access: "Public" },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold">Resources</h1>
      <p className="mt-4 text-[var(--voci-navy)]/80">
        Curated materials for growth. Member-only resources require portal sign-in.
      </p>
      <div className="mt-10 space-y-3">
        {resources.map((r) => (
          <Card key={r.title} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[var(--voci-gold)]">{r.type}</p>
              <p className="font-medium">{r.title}</p>
            </div>
            <span className="rounded-full bg-[var(--voci-cream)] px-3 py-1 text-xs">{r.access}</span>
          </Card>
        ))}
      </div>
      <p className="mt-8 text-sm">
        <Link href="/login" className="font-semibold text-[var(--voci-navy)] hover:underline">
          Sign in to the portal →
        </Link>
      </p>
    </div>
  );
}
