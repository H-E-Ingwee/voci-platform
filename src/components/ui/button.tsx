import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--voci-gold)] text-[var(--voci-navy)] hover:bg-[var(--voci-gold-light)] font-semibold",
  secondary: "bg-[var(--voci-navy)] text-white hover:bg-[var(--voci-navy-light)]",
  outline: "border-2 border-[var(--voci-navy)] text-[var(--voci-navy)] hover:bg-[var(--voci-navy)] hover:text-white",
  ghost: "text-[var(--voci-navy)] hover:bg-[var(--voci-cream)]",
  danger: "bg-[var(--voci-danger)] text-white hover:opacity-90",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-8 py-3 text-base",
    };
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg transition-colors disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
