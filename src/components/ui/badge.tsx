import { cn } from "@/lib/utils";

const variants = {
  default: "bg-[var(--voci-light-blue)] text-[var(--voci-dark-blue)]",
  blue: "bg-[var(--voci-blue)]/10 text-[var(--voci-blue)]",
  red: "bg-[var(--voci-red)]/10 text-[var(--voci-red)]",
  gold: "bg-[var(--voci-gold)]/15 text-[var(--voci-gold)]",
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-800",
  outline: "border border-[var(--voci-border)] text-[var(--voci-gray-text)]",
};

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof variants }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
