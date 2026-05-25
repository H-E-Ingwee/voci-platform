import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes, forwardRef } from "react";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full rounded-lg border border-[var(--voci-navy)]/20 bg-white px-4 py-2.5 text-[var(--voci-navy)] placeholder:text-[var(--voci-navy)]/40 focus:border-[var(--voci-gold)] focus:outline-none focus:ring-2 focus:ring-[var(--voci-gold)]/30 min-h-[100px]",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
