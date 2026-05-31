import { getPublishedTestimonials } from "@/lib/data/testimonials";
import { SectionHeader } from "@/components/marketing/section-header";
import { TestimonialCarousel } from "@/components/marketing/testimonial-carousel";
import { Heart, Sparkles, Target } from "lucide-react";

const icons = [Heart, Sparkles, Target];

export async function HomeTestimonials() {
  const testimonials = await getPublishedTestimonials();
  const items = testimonials.map((t, i) => ({
    id: t.id,
    quote: t.quote,
    author: t.author,
    role: t.role ?? "",
    impact: t.impact ?? "",
    icon: icons[i % icons.length],
  }));

  return (
    <section className="bg-[var(--voci-light-blue)] py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeader
          subtitle="STORIES"
          subtitleClass="text-[var(--voci-blue)]"
          title="Voices Transformed"
          className="mb-12"
        />
        <TestimonialCarousel items={items} />
      </div>
    </section>
  );
}
