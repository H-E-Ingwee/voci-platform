"use client";

import { BRAND } from "@/lib/content/brand";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function PageHero({
  title,
  subtitle,
  image = BRAND.heroImageFallback,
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
    <header className="page-hero relative overflow-hidden text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${image})` }}
        aria-hidden
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, rgba(20,33,61,0.9) 0%, rgba(0,123,255,0.5) 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[42vh] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
        <div
          className={cn(
            "transition-all duration-700",
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">{title}</h1>
        </div>

        {subtitle && (
          <div
            className={cn(
              "transition-all duration-700 delay-150",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90 md:text-xl">{subtitle}</p>
          </div>
        )}

        {children && (
          <div
            className={cn(
              "mt-8 transition-all duration-700 delay-300",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            {children}
          </div>
        )}
      </div>
    </header>
  );
}
