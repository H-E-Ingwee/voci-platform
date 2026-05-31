export interface PartnerRecord {
  id: string;
  name: string;
  category: string | null;
  logo_url: string | null;
  website_url: string | null;
  status: "active" | "prospect";
  sort_order: number;
  published: boolean;
}

export const PARTNER_SEED: Omit<PartnerRecord, "id">[] = [
  { name: "Murang'a University of Technology", category: "University", logo_url: null, website_url: null, status: "active", sort_order: 1, published: true },
  { name: "KESSHA", category: "Education", logo_url: null, website_url: null, status: "prospect", sort_order: 2, published: true },
  { name: "Safaricom Foundation", category: "Corporate", logo_url: null, website_url: null, status: "prospect", sort_order: 3, published: true },
  { name: "Equity Group Foundation", category: "Corporate", logo_url: null, website_url: null, status: "prospect", sort_order: 4, published: true },
  { name: "Ministry of Education / KICD", category: "Government", logo_url: null, website_url: null, status: "prospect", sort_order: 5, published: true },
  { name: "Office of the Dean of Students", category: "University", logo_url: null, website_url: null, status: "prospect", sort_order: 6, published: true },
  { name: "KEPSA", category: "Business", logo_url: null, website_url: null, status: "prospect", sort_order: 7, published: true },
  { name: "AISA", category: "International Schools", logo_url: null, website_url: null, status: "prospect", sort_order: 8, published: true },
  { name: "Council of International Schools", category: "International Schools", logo_url: null, website_url: null, status: "prospect", sort_order: 9, published: true },
  { name: "National Youth Council", category: "Youth", logo_url: null, website_url: null, status: "prospect", sort_order: 10, published: true },
  { name: "Mang'u High School", category: "High School", logo_url: null, website_url: null, status: "prospect", sort_order: 11, published: true },
  { name: "UNICEF Youth Envoy", category: "Global", logo_url: null, website_url: null, status: "prospect", sort_order: 12, published: true },
];

export const PARTNERS: PartnerRecord[] = PARTNER_SEED.map((p, i) => ({
  ...p,
  id: `p${i + 1}`,
}));
