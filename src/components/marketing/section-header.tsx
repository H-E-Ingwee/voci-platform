import { cn } from "@/lib/utils";

export function SectionHeader({
  subtitle,
  title,
  description,
  subtitleClass = "text-[var(--voci-blue)]",
  className,
}: {
  subtitle: string;
  title: string;
  description?: string;
  subtitleClass?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 text-center", className)}>
      <p className={cn("section-subtitle", subtitleClass)}>{subtitle}</p>
      <h2 className="font-display mt-2 text-3xl font-bold text-[var(--voci-dark-blue)] md:text-4xl">{title}</h2>
      {description && <p className="mx-auto mt-4 max-w-2xl text-[var(--voci-gray-text)]">{description}</p>}
    </div>
  );
}
