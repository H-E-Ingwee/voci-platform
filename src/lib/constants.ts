export const SITE = {
  name: "VOCI",
  fullName: "Voice of Change Initiative",
  tagline: "Empowering Voices. Transforming Leaders. Changing the World.",
  motto: "Your voice is your power. Use it to inspire, lead, and change the world.",
  email: "vociglobal@gmail.com",
  site: "vociglobal.site",
  phone: "+254 707 897 640",
};

export const PROGRAMS = [
  {
    slug: "high-school",
    title: "High School Student Leadership",
    theme: "Empowering Kenya's Next Generation of Principled Leaders",
    delivery: "1-Day Bootcamp · 2-Day Retreat",
    modules: [
      "The Modern Prefect/Leader",
      "The Juggling Act",
      "Peacemakers",
      "Finding Your Voice",
    ],
  },
  {
    slug: "campus-executive",
    title: "Campus Executive Leadership",
    theme: "Transitioning Student Influence into Global Marketplace Impact",
    delivery: "1-Day Seminar · 2-Day Summit",
    modules: [
      "The Executive Mindset",
      "High-Stakes Diplomacy",
      "From Campus to Corporate",
      "The Resilient Leader",
    ],
  },
  {
    slug: "international-school",
    title: "International School Leadership",
    theme: "Nurturing Global Citizens and Principled Visionaries",
    delivery: "1-Day Masterclass · 2-Day Global Summit",
    modules: [
      "The Global Citizen Leader",
      "The Diplomat's Toolkit",
      "Ideas that Impact",
      "The Leadership Brand",
    ],
  },
  {
    slug: "campus-cohort",
    title: "Campus Cohort — Foundation Programme",
    theme: "11-week transformative communication & leadership journey",
    delivery: "22 sessions · Hybrid · 3 pillars",
    modules: [
      "Empower Effective Communication (9 sessions)",
      "Elevate Personal Branding (8 sessions)",
      "Develop Principled Leadership (4 sessions)",
    ],
  },
  {
    slug: "partnerships",
    title: "Community & Partnership Programmes",
    theme: "Ecosystem training, mentorship, and advocacy",
    delivery: "Custom partnerships with CBOs, YPN, institutions",
    modules: [
      "Leadership academies",
      "VOCI Circles peer mentorship",
      "Advocacy clusters",
      "Impact project support",
    ],
  },
];

export const DEMO_USERS = {
  founder: { email: "founder@voci.demo", password: "voci-demo-2026", role: "founder" as const },
  member: { email: "member@voci.demo", password: "voci-demo-2026", role: "member" as const },
};
