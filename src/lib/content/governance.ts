/** From Leadership V3 + Public Profile */
export const GOVERNANCE_TIERS = [
  {
    tier: 1,
    body: "Global Leadership Assembly (GLA)",
    scope: "Global",
    function: "Supreme governing body — vision, strategy, policy, constitutional oversight",
    roles: [
      "Global President / Chairperson",
      "Global Vice President / Deputy",
      "Global Secretariat",
      "Global Treasury & Financial Management Head",
      "Global Director of Programs",
      "Global Director of Impact & Evaluation",
      "Global Director of Partnerships & Outreach",
      "Global Director of Digital Media & Communication",
      "Global Director of Membership & Alumni",
      "Advisory Board Representative",
    ],
  },
  {
    tier: 2,
    body: "Continental Leadership Teams (CLTs)",
    scope: "Continental",
    function: "Strategic oversight and localized adaptation per continent",
    roles: ["Continental Director", "Continental Programs & Events Lead", "Continental Outreach & Partnerships Lead", "Continental Membership & Communications Lead"],
  },
  {
    tier: 3,
    body: "National Leadership Teams (NLTs)",
    scope: "National",
    function: "Day-to-day operations and community engagement (Kenya — founding NLT)",
    roles: ["National Director", "National Programs & Events Lead", "National Outreach & Partnerships Lead", "National Membership & Communications Lead"],
  },
  {
    tier: 4,
    body: "Local Chapter Teams (LCTs)",
    scope: "Campus / Community",
    function: "Grassroots delivery — e.g. MUT Cohort 1",
    roles: ["Chapter Lead / Coordinator", "Programs & Events Coordinator", "Communications & Membership Coordinator", "Sphere Leaders", "Mentorship Director"],
  },
];

export const EXECUTIVE_TEAM = [
  {
    name: "Brian H. E. Ingwee",
    title: "Founder & President",
    bio: "Sets strategic vision, serves as primary spokesperson, and oversees VOCI operations. Leads partnerships and curriculum direction for Cohort 1 at MUT.",
    portraitIndex: 0,
  },
] as const;

/** Cohort 1 chapter leadership — portraits from session gallery */
export const CHAPTER_LEADERS = [
  {
    name: "Programs & Events Lead",
    title: "National Programs Coordinator",
    bio: "Coordinates session delivery, cohort calendar, and facilitator support for MUT Cohort 1.",
    portraitIndex: 1,
  },
  {
    name: "Membership & Communications Lead",
    title: "Chapter Communications",
    bio: "Drives member engagement, hub coordination, and cohort storytelling across channels.",
    portraitIndex: 2,
  },
  {
    name: "Business & Entrepreneurship Hub",
    title: "Hub Coordinator",
    bio: "Leads enterprise-focused peer learning and weekly hub outputs for business-minded members.",
    portraitIndex: 3,
  },
  {
    name: "Community Advocacy Hub",
    title: "Hub Coordinator",
    bio: "Connects civic engagement projects with VOCI values and local community partners.",
    portraitIndex: 4,
  },
] as const;

export const GOVERNANCE_PRINCIPLES = [
  { title: "Servant Leadership", desc: "Authority exercised with humility for the flourishing of members and communities." },
  { title: "Values Alignment", desc: "Leaders selected and evaluated against VOCI's six core values." },
  { title: "Distributed Ownership", desc: "Chapters, hubs, and networks co-own direction and outcomes." },
  { title: "Phased Growth", desc: "Lean volunteer start → formalize as reach and maturity expand." },
];
