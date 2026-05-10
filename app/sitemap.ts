import type { MetadataRoute } from "next";

import { sampleSite } from "@/lib/sample-data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ourdomain.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    },
    {
      url: `https://${sampleSite.slug}.ourdomain.com`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8
    }
  ];
}
