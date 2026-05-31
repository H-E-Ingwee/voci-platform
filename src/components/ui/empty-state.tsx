import Link from "next/link";
import { Button } from "./button";

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  className,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-dashed border-[var(--voci-border)] bg-[var(--voci-light-blue)]/50 p-10 text-center ${className ?? ""}`}>
      <p className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--voci-muted)]">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="mt-6 inline-block">
          <Button size="sm">{actionLabel}</Button>
        </Link>
      )}
    </div>
  );
}
