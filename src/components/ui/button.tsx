"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef, useState, MouseEvent } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-gradient-to-r from-[var(--voci-blue)] to-[var(--voci-gold)] text-white font-semibold shadow-md hover:scale-[1.01] transition-transform duration-200",
  secondary: "bg-[var(--voci-dark-blue)] text-white hover:opacity-90 transition-opacity duration-200",
  outline: "border-2 border-[var(--voci-blue)] text-[var(--voci-blue)] hover:bg-[var(--voci-blue)] hover:text-white transition-colors duration-200",
  ghost: "text-[var(--voci-dark-blue)] hover:bg-[var(--voci-light-blue)] transition-colors duration-200",
  danger: "bg-[var(--voci-red)] text-white hover:opacity-90 transition-opacity duration-200",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  isPill?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isPill = false, ...props }, ref) => {
    const [ripple, setRipple] = useState<Array<{ id: number; x: number; y: number }>>([]);
    const [nextId, setNextId] = useState(0);

    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const id = nextId;
      setNextId(id + 1);
      setRipple((prev) => [...prev, { id, x, y }]);

      setTimeout(() => {
        setRipple((prev) => prev.filter((r) => r.id !== id));
      }, 600);

      props.onClick?.(e);
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-sm",
      lg: "px-8 py-3 text-base",
    };

    const baseClass = isPill
      ? "btn-pill bg-[var(--voci-red)] text-white hover:animate-glow-pulse"
      : "";

    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center rounded-lg disabled:opacity-50 overflow-hidden transition-all duration-200",
          !isPill && "hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--voci-blue)]",
          isPill && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--voci-red)]",
          !isPill && variants[variant],
          baseClass,
          sizes[size],
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {/* Ripple effect */}
        {!isPill && ripple.map((r) => (
          <span
            key={r.id}
            className="absolute bg-white/40 rounded-full animate-ripple pointer-events-none"
            style={{
              left: r.x,
              top: r.y,
              width: "8px",
              height: "8px",
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
        
        {props.children}
      </button>
    );
  }
);
Button.displayName = "Button";
