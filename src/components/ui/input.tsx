import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-lg border border-[var(--voci-navy)]/20 bg-white px-4 py-2.5 text-[var(--voci-navy)] placeholder:text-[var(--voci-navy)]/40 focus:border-[var(--voci-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--voci-gold)]/30",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
