import { cn } from "@/lib/utils";

export function FormField({
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label className="block text-sm font-semibold text-[var(--voci-dark-blue)]">
        {label}
        {required && <span className="ml-1 text-[var(--voci-red)]">*</span>}
      </label>
      {children}
      {(error || hint) && (
        <p className={cn("text-xs", error ? "text-red-600" : "text-[var(--voci-muted)]")}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
