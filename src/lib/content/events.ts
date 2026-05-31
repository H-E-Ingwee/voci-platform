export type PublicEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  type: string;
  description: string;
  capacity?: string;
  /** ISO start for calendar links */
  startsAt: string;
  endsAt?: string;
};

export const PUBLIC_EVENTS: PublicEvent[] = [
  {
    id: "orientation",
    title: "Cohort Orientation Weekend",
    date: "Jan 10–11, 2026",
    time: "9:00 AM – 5:00 PM",
    location: "MUT Main Campus",
    type: "Cohort",
    description: "Foundation phase kickoff — expectations, culture, and first assignments.",
    capacity: "Cohort participants",
    startsAt: "2026-01-10T06:00:00.000Z",
    endsAt: "2026-01-11T15:00:00.000Z",
  },
  {
    id: "communication-pillar",
    title: "Communication Pillar — Session 2",
    date: "Feb 2026",
    time: "TBA",
    location: "MUT · Hybrid",
    type: "Session",
    description: "Power of words, articulation, and confident public speaking.",
    startsAt: "2026-02-15T09:00:00.000Z",
    endsAt: "2026-02-15T12:00:00.000Z",
  },
  {
    id: "branding-workshop",
    title: "Personal Branding Workshop",
    date: "Mar 2026",
    time: "TBA",
    location: "MUT",
    type: "Workshop",
    description: "Build an authentic personal brand aligned with your sphere of influence.",
    startsAt: "2026-03-10T09:00:00.000Z",
    endsAt: "2026-03-10T14:00:00.000Z",
  },
  {
    id: "hub-launch",
    title: "VOCI Hubs Launch Day",
    date: "Mar 2026",
    time: "TBA",
    location: "MUT",
    type: "Community",
    description: "Form hub groups and launch peer accountability challenges.",
    startsAt: "2026-03-20T09:00:00.000Z",
    endsAt: "2026-03-20T16:00:00.000Z",
  },
  {
    id: "leadership-summit",
    title: "Principled Leadership Summit",
    date: "Apr 2026",
    time: "TBA",
    location: "MUT",
    type: "Summit",
    description: "Capstone leadership sessions and voice assessment reviews.",
    startsAt: "2026-04-05T09:00:00.000Z",
    endsAt: "2026-04-05T17:00:00.000Z",
  },
  {
    id: "cohort2-info",
    title: "Cohort 2 Information Session",
    date: "May 2026",
    time: "TBA",
    location: "Online · MUT",
    type: "Recruitment",
    description: "Learn about applying for the next VOCI cohort at Murang'a University.",
    startsAt: "2026-05-01T14:00:00.000Z",
    endsAt: "2026-05-01T16:00:00.000Z",
  },
];

const EVENT_TYPE_DESCRIPTIONS: Record<string, string> = {
  Cohort: "Foundation phase kickoffs and cohort milestones",
  Session: "Curriculum pillar sessions and skill-building",
  Workshop: "Hands-on branding and communication workshops",
  Community: "Hub launches and peer connection events",
  Summit: "Capstone leadership and assessment reviews",
  Recruitment: "Information sessions for prospective members",
};

export function getEventTypeSummary() {
  const counts = new Map<string, number>();
  for (const event of PUBLIC_EVENTS) {
    counts.set(event.type, (counts.get(event.type) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([type, count]) => ({
    type,
    count,
    desc: EVENT_TYPE_DESCRIPTIONS[type] ?? "VOCI community events",
  }));
}

export function googleCalendarUrl(event: PublicEvent): string {
  const start = event.startsAt.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = (event.endsAt ?? event.startsAt).replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: event.description,
    location: event.location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
