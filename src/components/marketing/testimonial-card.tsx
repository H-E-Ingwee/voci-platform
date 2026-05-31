import { ReactNode } from "react";
import { CheckCircle } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  impact: string;
  icon: ReactNode;
}

export function TestimonialCard({ quote, author, role, impact, icon }: TestimonialCardProps) {
  return (
    <article className="rounded-3xl bg-white border border-[var(--voci-blue)]/10 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col justify-between gap-6" aria-label={`Testimonial from ${author}`}>
      <div>
        <div className="inline-flex items-center justify-center rounded-2xl bg-[var(--voci-blue)]/10 p-3 mb-5 text-[var(--voci-blue)] w-fit">
          {icon}
        </div>
        <blockquote className="text-[var(--voci-gray-text)] leading-relaxed italic">“{quote}”</blockquote>
      </div>

      <footer className="pt-4 border-t border-[var(--voci-blue)]/10">
        <p className="font-display text-lg font-bold text-[var(--voci-dark-blue)]">{author}</p>
        <p className="text-sm text-[var(--voci-gray-text)]">{role}</p>
        <div className="mt-4 inline-flex items-start gap-2 rounded-2xl bg-[var(--voci-blue)]/10 p-4">
          <CheckCircle className="w-5 h-5 text-[var(--voci-blue)] mt-0.5" />
          <p className="text-sm font-semibold text-[var(--voci-dark-blue)]">{impact}</p>
        </div>
      </footer>
    </article>
  );
}
