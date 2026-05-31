"use client";

import { BRAND } from "@/lib/content/brand";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function PageHero({
  title,
  subtitle,
  image = BRAND.heroImage,
  children,
}: {
  title: string;
  subtitle?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <header
      className="page-hero text-white relative overflow-hidden"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className={cn("hero-overlay absolute inset-0")} />
      
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center flex flex-col items-center justify-center min-h-[42vh]">
        <div className={cn(
          "transition-all duration-700",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <h1 className="font-display text-4xl font-bold md:text-5xl lg:text-6xl leading-tight">
            {title}
          </h1>
        </div>

        {subtitle && (
          <div className={cn(
            "transition-all duration-700 delay-150",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-white/90">
              {subtitle}
            </p>
          </div>
        )}

        {children && (
          <div className={cn(
            "mt-8 transition-all duration-700 delay-300",
            isLoaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
          )}>
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
