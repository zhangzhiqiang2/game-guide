import type { MetadataRoute } from "next";
import { guides } from "@/app/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://qieizeidijing.com";

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${baseUrl}/guide/${guide.slug}`,
    lastModified: new Date(guide.updatedAt ?? guide.publishedAt),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/tools/recipes`,
      lastModified: new Date("2026-07-30"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...guidePages,
  ];
}
