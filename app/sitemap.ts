import type { MetadataRoute } from "next";
import { business, nav } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: `${business.siteUrl}${n.href === "/" ? "" : n.href}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: n.href === "/" ? 1 : 0.8,
  }));
}
