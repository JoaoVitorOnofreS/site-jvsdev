import type { MetadataRoute } from "next";
import { getSiteUrl, projects } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const url = getSiteUrl();
  if (!url) return [];
  return [
    { url: url.origin, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: url.origin + "/projetos/" + p.slug,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
