import type { MetadataRoute } from "next";
import { caseStudiesByLocale } from "@/data/portfolio-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://portfolio-rafael-friedel.vercel.app";
  const now = new Date();

  return [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...caseStudiesByLocale.en.map((study) => ({
      url: `${base}/case-studies/${study.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
