import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-end justify-between gap-4", className)}>
      <div>
        <h1 className="font-display text-3xl font-bold text-[var(--voci-dark-blue)] md:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-[var(--voci-muted)]">{description}</p>}
      </div>
      {action}
    </div>
  );
}
