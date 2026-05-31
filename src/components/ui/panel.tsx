import { cn } from "@/lib/utils";

export function Panel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-2xl border border-[var(--voci-border)] bg-white p-5 shadow-sm", className)}
      {...props}
    />
  );
}

export function StatPanel({
  label,
  value,
  hint,
  accent = "gold",
}: {
  label: string;
  value: string | number;
  hint?: string;
  accent?: "gold" | "blue";
}) {
  return (
    <Panel className="p-6">
      <p
        className={cn(
          "text-sm uppercase tracking-[0.2em]",
          accent === "gold" ? "text-[var(--voci-gold)]" : "text-[var(--voci-blue)]"
        )}
      >
        {label}
      </p>
      <p className="mt-3 text-4xl font-bold text-[var(--voci-dark-blue)]">{value}</p>
      {hint && <p className="mt-2 text-sm text-[var(--voci-muted)]">{hint}</p>}
    </Panel>
  );
}
