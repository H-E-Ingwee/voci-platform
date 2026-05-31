import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vociglobal.site";
  const routes = [
    "",
    "/about",
    "/programs",
    "/impact",
    "/gallery",
    "/events",
    "/resources",
    "/cohort-report",
    "/leadership",
    "/team",
    "/apply",
    "/partner",
    "/contact",
  ];

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
