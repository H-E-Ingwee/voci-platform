import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes, forwardRef } from "react";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full rounded-2xl border border-[var(--voci-navy)]/10 bg-white px-4 py-3 text-[var(--voci-navy)] placeholder:text-[var(--voci-navy)]/40 shadow-sm transition-all duration-200",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--voci-gold)]/30 min-h-[120px] resize-none",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
