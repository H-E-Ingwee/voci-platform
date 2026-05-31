import { getPublishedTestimonials } from "@/lib/data/testimonials";
import { SectionHeader } from "@/components/marketing/section-header";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { Heart, Sparkles, Target, Zap, Star } from "lucide-react";

const icons = [Heart, Sparkles, Target, Zap, Star];

export async function ImpactTestimonials() {
  const testimonials = await getPublishedTestimonials();

  return (
    <section className="bg-gradient-to-b from-[var(--voci-light-blue)]/20 to-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          subtitle="TESTIMONIALS"
          subtitleClass="text-[var(--voci-gold)]"
          title="Stories of Transformation"
          description="Hear directly from participants how VOCI has impacted their lives and leadership"
          className="mb-16"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => {
            const Icon = icons[i % icons.length];
            return (
              <TestimonialCard
                key={t.id}
                quote={t.quote}
                author={t.author}
                role={t.role ?? ""}
                impact={t.impact ?? ""}
                icon={<Icon className="h-6 w-6" />}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
