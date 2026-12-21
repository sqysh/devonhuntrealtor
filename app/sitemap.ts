import type { MetadataRoute } from "next";
import { TOWN_PAGES } from "@/app/(public)/[town]/_constants/town-guides.constants";

const BASE_URL = "https://www.devonhuntrealtor.com";

const routes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/areas", changeFrequency: "monthly", priority: 0.8 },
  { path: "/north-shore-realtor", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/buying-a-home-in-massachusetts",
    changeFrequency: "yearly",
    priority: 0.8,
  },
  {
    path: "/selling-a-home-in-massachusetts",
    changeFrequency: "yearly",
    priority: 0.8,
  },
  {
    path: "/massachusetts-deed-excise-tax-calculator",
    changeFrequency: "yearly",
    priority: 0.7,
  },
  { path: "/testimonials", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "yearly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.8 },
] as const;

/**
 * app/sitemap.ts — served at /sitemap.xml. Town pages come from the same
 * list that generates their routes, so the sitemap can't drift from
 * what's actually routable.
 *
 * No lastModified: stamping every URL with the build time claims every
 * page changed on every deploy, and Google stops trusting lastmod for
 * sites that do that.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...routes,
    ...TOWN_PAGES.map(({ path }) => ({
      path,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ].map(({ path, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency,
    priority,
  }));
}
