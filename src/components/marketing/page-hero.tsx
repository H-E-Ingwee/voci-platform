import { BRAND } from "@/lib/content/brand";
import { cn } from "@/lib/utils";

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
  return (
    <header
      className="page-hero text-white"
      style={{ backgroundImage: `url(${image})` }}
    >
      <div className={cn("hero-overlay absolute inset-0")} />
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center">
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">{subtitle}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  );
}
