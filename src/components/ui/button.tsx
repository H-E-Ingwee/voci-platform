import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-[var(--voci-blue)] text-white hover:bg-[#0069d9] font-semibold",
  secondary: "bg-[var(--voci-dark-blue)] text-white hover:opacity-90",
  outline: "border-2 border-[var(--voci-blue)] text-[var(--voci-blue)] hover:bg-[var(--voci-blue)] hover:text-white",
  ghost: "text-[var(--voci-dark-blue)] hover:bg-[var(--voci-light-blue)]",
  danger: "bg-[var(--voci-red)] text-white hover:opacity-90",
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
