import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://glowgracesalon.com",
      lastModified: new Date("2026-05-29"),
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
