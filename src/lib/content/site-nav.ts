import { COHORT_COPY } from "@/lib/content/brand";

export type NavLink = { href: string; label: string };

export const NAV_GROUPS: { label: string; links: NavLink[] }[] = [
  {
    label: "About",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/team", label: "Team" },
      { href: "/leadership", label: "Leadership" },
    ],
  },
  {
    label: "Programs",
    links: [
      { href: "/programs", label: "Programs" },
      { href: "/events", label: "Events" },
      { href: "/cohort-report", label: COHORT_COPY.reportLabel },
    ],
  },
  {
    label: "Impact",
    links: [
      { href: "/impact", label: "Impact" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    label: "Connect",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/partner", label: "Partner" },
      { href: "/resources", label: "Resources" },
    ],
  },
];

export const FOOTER_EXPLORE: NavLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/cohort-report", label: COHORT_COPY.reportLabel },
  { href: "/leadership", label: "Leadership" },
  { href: "/resources", label: "Resources" },
];

export const FOOTER_GET_INVOLVED: NavLink[] = [
  { href: "/apply", label: `Apply — ${COHORT_COPY.activeRecruitment}` },
  { href: "/partner", label: "Partner with VOCI" },
  { href: "/contact", label: "Contact" },
  { href: "/login", label: "Member Portal" },
  { href: "/team", label: "Our Team" },
];
