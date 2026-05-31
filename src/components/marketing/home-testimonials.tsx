import { getPublishedTestimonials } from "@/lib/data/testimonials";
import { TestimonialCard } from "@/components/marketing/testimonial-card";
import { SectionHeader } from "@/components/marketing/section-header";
import { Heart, Sparkles, Target } from "lucide-react";

const icons = [Heart, Sparkles, Target];

export async function HomeTestimonials() {
  const testimonials = await getPublishedTestimonials();

  return (
    <section className="py-20 bg-[var(--voci-light-blue)]">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader subtitle="STORIES" subtitleClass="text-[var(--voci-blue)]" title="Voices Transformed" className="mb-12" />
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
                icon={<Icon className="w-6 h-6" />}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
