import { COHORT_COPY } from "@/lib/content/brand";
import { COHORT_REPORT } from "@/lib/content/cohort-report";

/** Single source of truth for public-facing impact numbers */
export function getPublicImpactStats() {
  const [sessions, hubs, modules, reading] = COHORT_REPORT.stats;
  return {
    participants: COHORT_COPY.trainedStat,
    participantsRaw: "31",
    sessions: sessions.value,
    hubs: hubs.value,
    curriculumModules: modules.value,
    readingChallengeDays: reading.value,
    cohort: COHORT_REPORT.cohort,
    campus: COHORT_REPORT.campus,
    period: COHORT_REPORT.period,
  };
}

export const PUBLIC_IMPACT_COUNTERS = [
  { end: getPublicImpactStats().sessions, label: "Sessions Delivered" },
  { end: getPublicImpactStats().hubs, label: "VOCI Hubs" },
  { end: getPublicImpactStats().participants, label: "Leaders Trained" },
  { end: getPublicImpactStats().readingChallengeDays, label: "Day Reading Challenge" },
] as const;

export const PUBLIC_IMPACT_CARDS = [
  {
    value: getPublicImpactStats().participantsRaw,
    label: "Active Participants",
    desc: "Cohort 1 members at Murang'a University",
  },
  {
    value: getPublicImpactStats().sessions,
    label: "Sessions Delivered",
    desc: "Transformative learning experiences",
  },
  {
    value: getPublicImpactStats().hubs,
    label: "VOCI Hubs",
    desc: "Sector-focused impact networks",
  },
  {
    value: getPublicImpactStats().readingChallengeDays,
    label: "Reading Challenge",
    desc: "Days of intentional reading commitment",
  },
] as const;
