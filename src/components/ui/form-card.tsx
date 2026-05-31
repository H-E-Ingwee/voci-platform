import { cn } from "@/lib/utils";

export function FormCard({
  children,
  className,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className={cn("form-card rounded-[2rem] border border-[var(--voci-border)] p-8 shadow-lg", className)}>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h2 className="font-display text-xl font-bold text-[var(--voci-dark-blue)]">{title}</h2>}
          {subtitle && <p className="mt-1 text-sm text-[var(--voci-muted)]">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}
