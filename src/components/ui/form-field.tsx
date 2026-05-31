import React, { useId } from "react";
import { cn } from "@/lib/utils";

export function FormField({
  label,
  hint,
  error,
  required,
  children,
  className,
  htmlFor,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
  htmlFor?: string;
}) {
  const autoId = useId();
  const fieldId = htmlFor ?? autoId;
  const describedBy = error || hint ? `${fieldId}-desc` : undefined;

  let field = children;
  if (React.isValidElement(children)) {
    field = React.cloneElement(children as React.ReactElement<Record<string, unknown>>, {
      id: fieldId,
      "aria-describedby": describedBy,
    });
  }

  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={fieldId} className="block text-sm font-semibold text-[var(--voci-dark-blue)]">
        {label}
        {required && <span className="ml-1 text-[var(--voci-red)]">*</span>}
      </label>
      {field}
      {(error || hint) && (
        <p
          id={describedBy}
          className={cn("text-xs", error ? "text-red-600" : "text-[var(--voci-muted)]")}
          role={error ? "alert" : undefined}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
