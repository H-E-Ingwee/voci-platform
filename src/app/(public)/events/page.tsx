import { PageHero } from "@/components/marketing/page-hero";
import { SectionHeader } from "@/components/marketing/section-header";
import { formatDateTime } from "@/lib/utils";
import {
  Calendar,
  MapPin,
  Users,
  Zap,
  Award,
  Megaphone,
  BookOpen,
  Heart,
} from "lucide-react";

const events = [
  {
    title: "VOCI Speaker Series #1",
    description: "Know Yourself Early — Foundation for Influence, Exposure & Skill Mastery",
    starts_at: "2026-03-01T18:00:00+03:00",
    type: "Speaker Series",
    icon: Megaphone,
    location: "MUT Main Hall",
    capacity: "200+ attendees",
    color: "bg-blue-50",
    borderColor: "border-[var(--voci-blue)]",
  },
  {
    title: "Constitution Launch",
    description: "Official launch of VOCI Constitution 2035 - Our foundational governance document for global growth",
    starts_at: "2026-02-05T16:00:00+03:00",
    type: "Milestone",
    icon: Award,
    location: "Virtual + In-person",
    capacity: "All welcome",
    color: "bg-yellow-50",
    borderColor: "border-[var(--voci-gold)]",
  },
  {
    title: "Outdoor Team Building",
    description: "Cohort bonding, leadership challenges, and experiential learning in nature",
    starts_at: "2026-03-21T09:00:00+03:00",
    type: "Event",
    icon: Heart,
    location: "Fourteen Falls, Murang'a",
    capacity: "Cohort 1 participants",
    color: "bg-red-50",
    borderColor: "border-[var(--voci-red)]",
  },
  {
    title: "Young Professionals Network Inaugural Summit",
    description: "Networking forum for professionals, mentorship marketplace, and sector-specific panels",
    starts_at: "2026-04-15T08:30:00+03:00",
    type: "Professional Event",
    icon: Users,
    location: "Nairobi Convention Centre",
    capacity: "500+ professionals",
    color: "bg-purple-50",
    borderColor: "border-purple-400",
  },
  {
    title: "Public Speaking & Pitch Competition",
    description: "Annual championship for emerging leaders - $5,000 prize pool",
    starts_at: "2026-05-10T10:00:00+03:00",
    type: "Competition",
    icon: Zap,
    location: "MUT Auditorium",
    capacity: "100+ competitors",
    color: "bg-orange-50",
    borderColor: "border-orange-400",
  },
  {
    title: "VOCI Reading Challenge Kickoff",
    description: "Launch of our annual 31-day reading challenge building a culture of intellectual growth",
    starts_at: "2026-06-01T18:00:00+03:00",
    type: "Initiative",
    icon: BookOpen,
    location: "Virtual",
    capacity: "Unlimited",
    color: "bg-green-50",
    borderColor: "border-green-400",
  },
];

const eventTypes = [
  { type: "Speaker Series", count: 3, desc: "Featuring industry leaders and changemakers" },
  { type: "Competitions", count: 2, desc: "Annual speaking & pitch championships" },
  { type: "Workshops", count: 5, desc: "Hands-on skill-building sessions" },
  { type: "Networking", count: 4, desc: "Professional and peer connections" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        title="VOCI Events & Engagements"
        subtitle="Speaker Series, competitions, workshops, and transformative experiences designed to inspire and connect."
      />

      {/* Event Types Overview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="CALENDAR"
            subtitleClass="text-[var(--voci-gold)]"
            title="A Year of Growth & Connection"
            description="Join us for transformative events that inspire, equip, and unite a community of leaders"
            className="mb-16"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {eventTypes.map((item, idx) => (
              <div
                key={item.type}
                className="animate-fade-in-up card-hover group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="rounded-2xl bg-gradient-to-br from-[var(--voci-light-blue)]/30 to-white border-2 border-gray-200 p-6 text-center h-full group-hover:border-[var(--voci-blue)]/50 group-hover:shadow-lg transition-all">
                  <p className="text-3xl font-bold text-[var(--voci-blue)] font-display">{item.count}</p>
                  <h4 className="font-display font-bold text-[var(--voci-dark-blue)] mt-2">
                    {item.type}
                  </h4>
                  <p className="text-sm text-[var(--voci-gray-text)] mt-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gradient-to-b from-[var(--voci-light-blue)]/20 to-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeader
            subtitle="UPCOMING"
            subtitleClass="text-[var(--voci-red)]"
            title="Featured Events"
            description="Mark your calendar for these transformative experiences"
            className="mb-16"
          />

          <div className="space-y-6">
            {events.map((event, idx) => {
              const Icon = event.icon;
              return (
                <div
                  key={event.title}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  <div className={`rounded-2xl border-2 ${event.borderColor} ${event.color} p-8 hover:shadow-lg transition-all duration-300`}>
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      {/* Icon and Type */}
                      <div className="flex-shrink-0">
                        <div className="p-4 rounded-lg bg-white border-2 border-current">
                          <Icon className="w-8 h-8" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                          <div>
                            <p className="text-xs font-bold tracking-widest uppercase text-current">
                              {event.type}
                            </p>
                            <h3 className="font-display text-2xl font-bold text-[var(--voci-dark-blue)] mt-2">
                              {event.title}
                            </h3>
                          </div>
                        </div>

                        <p className="text-[var(--voci-gray-text)] leading-relaxed mb-6">
                          {event.description}
                        </p>

                        {/* Details Grid */}
                        <div className="grid md:grid-cols-3 gap-4">
                          <div className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-current flex-shrink-0" />
                            <div>
                              <p className="text-xs font-bold text-[var(--voci-dark-blue)]">Date & Time</p>
                              <p className="text-sm text-[var(--voci-gray-text)]">{formatDateTime(event.starts_at)}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <MapPin className="w-5 h-5 text-current flex-shrink-0" />
                            <div>
                              <p className="text-xs font-bold text-[var(--voci-dark-blue)]">Location</p>
                              <p className="text-sm text-[var(--voci-gray-text)]">{event.location}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <Users className="w-5 h-5 text-current flex-shrink-0" />
                            <div>
                              <p className="text-xs font-bold text-[var(--voci-dark-blue)]">Capacity</p>
                              <p className="text-sm text-[var(--voci-gray-text)]">{event.capacity}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="py-20 bg-gradient-to-r from-[var(--voci-dark-blue)] to-[#1a3a52]">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 animate-slide-in-down">
            Don't Miss Out
          </h2>
          <p className="text-lg text-white/90 mb-10 leading-relaxed animate-fade-in-up">
            Subscribe to our newsletter to get event invitations, speaker announcements, and special opportunities delivered to your inbox.
          </p>

          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-[var(--voci-dark-blue)] focus:outline-none focus:ring-2 focus:ring-[var(--voci-gold)]"
              required
            />
            <button
              type="submit"
              className="px-8 py-3 bg-[var(--voci-gold)] text-[var(--voci-dark-blue)] font-bold rounded-lg hover:bg-white transition-all hover:shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
