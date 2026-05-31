"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, useEffect, useRef, useState } from "react";

export function Card({ 
  className, 
  animate = true,
  ...props 
}: HTMLAttributes<HTMLDivElement> & { animate?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!animate) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [animate]);

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border border-[var(--voci-navy)]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[var(--voci-blue)]/20",
        animate && "card-hover",
        isVisible ? "animate-fade-in-up" : "opacity-0",
        className
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("text-lg font-semibold text-[var(--voci-navy)] transition-transform duration-300", className)} {...props} />;
}
