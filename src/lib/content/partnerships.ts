export interface Partner {
  id: string;
  name: string;
  category: string;
  status: "active" | "prospect";
}

export const PARTNERS: Partner[] = [
  { id: "p1", name: "Murang'a University of Technology", category: "University", status: "active" },
  { id: "p2", name: "KESSHA", category: "Education", status: "prospect" },
  { id: "p3", name: "Safaricom Foundation", category: "Corporate", status: "prospect" },
  { id: "p4", name: "Equity Group Foundation", category: "Corporate", status: "prospect" },
  { id: "p5", name: "Ministry of Education / KICD", category: "Government", status: "prospect" },
  { id: "p6", name: "Office of the Dean of Students", category: "University", status: "prospect" },
  { id: "p7", name: "KEPSA", category: "Business", status: "prospect" },
  { id: "p8", name: "AISA", category: "International Schools", status: "prospect" },
  { id: "p9", name: "Council of International Schools", category: "International Schools", status: "prospect" },
  { id: "p10", name: "National Youth Council", category: "Youth", status: "prospect" },
  { id: "p11", name: "Mang'u High School", category: "High School", status: "prospect" },
  { id: "p12", name: "UNICEF Youth Envoy", category: "Global", status: "prospect" },
];
