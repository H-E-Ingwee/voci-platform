import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

const STABLE_LAST_MODIFIED = new Date("2026-05-01T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? `https://${SITE.site}`;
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
    "/privacy",
    "/terms",
  ];

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: STABLE_LAST_MODIFIED,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" || path === "/apply" ? 1 : 0.8,
  }));
}
