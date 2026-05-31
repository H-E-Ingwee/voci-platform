import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/marketing/use-in-view";

export function DarkCtaBand({
  title,
  description,
  primaryHref = "/apply",
  primaryLabel = "Apply Now",
  secondaryHref = "/contact",
  secondaryLabel = "Get In Touch",
  backgroundImage,
}: {
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative overflow-hidden py-20">
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
          aria-hidden
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(20,33,61,0.92) 0%, rgba(0,123,255,0.75) 100%)",
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <Reveal>
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/90">{description}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href={primaryHref}>
              <Button size="lg" className="btn-pill bg-[var(--voci-gold)] px-8 text-[var(--voci-dark-blue)] hover:bg-white">
                {primaryLabel} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href={secondaryHref}>
              <Button
                variant="outline"
                size="lg"
                className="btn-pill border-white px-8 text-white hover:bg-white hover:text-[var(--voci-dark-blue)]"
              >
                {secondaryLabel}
              </Button>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
