import Link from "next/link";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { EventsNewsletterForm } from "@/components/marketing/events-newsletter-form";
import { PUBLIC_EVENTS, googleCalendarUrl } from "@/lib/content/events";
import { Calendar, MapPin, Users, Megaphone, BookOpen, Heart, Award, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const typeIcons: Record<string, LucideIcon> = {
  Cohort: Users,
  Session: Megaphone,
  Workshop: BookOpen,
  Community: Heart,
  Summit: Award,
  Recruitment: Zap,
};

export const metadata = { title: "Events" };

const eventTypes = [
  { type: "Speaker Series", count: 3, desc: "Industry leaders and changemakers" },
  { type: "Workshops", count: 5, desc: "Hands-on skill-building sessions" },
  { type: "Community", count: 4, desc: "Peer and professional connections" },
  { type: "Competitions", count: 2, desc: "Speaking and pitch showcases" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="VOCI Events & Engagements"
        subtitle="Speaker series, workshops, and transformative experiences designed to inspire and connect."
      />

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="CALENDAR"
            subtitleClass="text-[var(--voci-gold)]"
            title="A Year of Growth & Connection"
            description="Join us for events that inspire, equip, and unite a community of leaders"
            className="mb-16"
          />
          <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {eventTypes.map((item) => (
              <div
                key={item.type}
                className="card-hover rounded-2xl border-2 border-[var(--voci-border)] bg-gradient-to-br from-[var(--voci-light-blue)]/30 to-white p-6 text-center"
              >
                <p className="font-display text-3xl font-bold text-[var(--voci-blue)]">{item.count}</p>
                <h4 className="mt-2 font-display font-bold text-[var(--voci-dark-blue)]">{item.type}</h4>
                <p className="mt-2 text-sm text-[var(--voci-gray-text)]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-[var(--voci-light-blue)]/20 to-white py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="UPCOMING"
            subtitleClass="text-[var(--voci-red)]"
            title="Featured Events"
            description="Mark your calendar for these transformative experiences"
            className="mb-16"
          />
          <div className="space-y-6">
            {PUBLIC_EVENTS.map((event) => {
              const Icon = typeIcons[event.type] ?? Calendar;
              return (
                <div
                  key={event.id}
                  className="rounded-2xl border-2 border-[var(--voci-blue)]/20 bg-white p-8 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-start">
                    <div className="shrink-0 rounded-lg border-2 border-[var(--voci-blue)]/30 bg-[var(--voci-light-blue)] p-4">
                      <Icon className="h-8 w-8 text-[var(--voci-blue)]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold uppercase tracking-widest text-[var(--voci-gold)]">
                        {event.type}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[var(--voci-dark-blue)]">
                        {event.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-[var(--voci-gray-text)]">{event.description}</p>
                      <div className="mt-6 grid gap-4 md:grid-cols-3">
                        <div className="flex items-center gap-3">
                          <Calendar className="h-5 w-5 shrink-0 text-[var(--voci-blue)]" />
                          <div>
                            <p className="text-xs font-bold text-[var(--voci-dark-blue)]">When</p>
                            <p className="text-sm text-[var(--voci-gray-text)]">
                              {event.date} · {event.time}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 shrink-0 text-[var(--voci-red)]" />
                          <div>
                            <p className="text-xs font-bold text-[var(--voci-dark-blue)]">Where</p>
                            <p className="text-sm text-[var(--voci-gray-text)]">{event.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Users className="h-5 w-5 shrink-0 text-[var(--voci-gold)]" />
                          <div>
                            <p className="text-xs font-bold text-[var(--voci-dark-blue)]">Who</p>
                            <p className="text-sm text-[var(--voci-gray-text)]">{event.capacity ?? "Open"}</p>
                          </div>
                        </div>
                      </div>
                      <a
                        href={googleCalendarUrl(event)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block text-sm font-semibold text-[var(--voci-blue)] hover:underline"
                      >
                        Add to Google Calendar →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-[var(--voci-dark-blue)] to-[#1a3a52] py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">Stay in the loop</h2>
          <p className="mx-auto mt-6 max-w-lg text-lg text-white/90">
            Get event invitations, speaker announcements, and cohort updates in your inbox.
          </p>
          <div className="mt-10">
            <EventsNewsletterForm />
          </div>
          <p className="mt-6 text-sm text-white/70">
            Prefer to apply now?{" "}
            <Link href="/apply" className="font-semibold text-[var(--voci-gold)] hover:underline">
              Join Cohort 2
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
