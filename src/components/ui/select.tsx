import { cn } from "@/lib/utils";
import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, hint, children, ...props }, ref) => (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-semibold text-[var(--voci-dark-blue)]">
          {label}
          {props.required && <span className="ml-1 text-[var(--voci-red)]">*</span>}
        </label>
      )}
      <select
        ref={ref}
        className={cn(
          "w-full rounded-2xl border bg-white px-4 py-3 text-[var(--voci-dark-blue)] shadow-sm transition-all",
          "focus:border-[var(--voci-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--voci-blue)]/20",
          error ? "border-red-500" : "border-[var(--voci-border)]",
          className
        )}
        {...props}
      >
        {children}
      </select>
      {(error || hint) && (
        <p className={cn("mt-1.5 text-xs", error ? "text-red-600" : "text-[var(--voci-muted)]")}>
          {error || hint}
        </p>
      )}
    </div>
  )
);
Select.displayName = "Select";
