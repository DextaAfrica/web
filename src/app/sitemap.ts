import type { MetadataRoute } from "next";
import { INSIGHT_SLUGS } from "@/features/insights/data";
import { PROJECT_SLUGS } from "@/features/projects/data";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const projectRoutes: MetadataRoute.Sitemap = PROJECT_SLUGS.map((slug) => ({
    url: `${env.NEXT_PUBLIC_SITE_URL}/projects/${slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));
  const insightRoutes: MetadataRoute.Sitemap = INSIGHT_SLUGS.map((slug) => ({
    url: `${env.NEXT_PUBLIC_SITE_URL}/insights/${slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    {
      url: env.NEXT_PUBLIC_SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${env.NEXT_PUBLIC_SITE_URL}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...projectRoutes,
    {
      url: `${env.NEXT_PUBLIC_SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${env.NEXT_PUBLIC_SITE_URL}/insights`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...insightRoutes,
    {
      url: `${env.NEXT_PUBLIC_SITE_URL}/book-inspection`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${env.NEXT_PUBLIC_SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
