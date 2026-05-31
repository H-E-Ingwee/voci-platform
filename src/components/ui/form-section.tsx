import React from "react";

export function FormSection({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-2">
      <h3 className="text-lg font-semibold text-[var(--voci-dark-blue)]">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-[var(--voci-navy)]/70">{subtitle}</p>}
    </div>
  );
}

export default FormSection;
