import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  const url = getSiteUrl();
  return {
    rules: { userAgent: "*", ...(url ? { allow: "/" } : { disallow: "/" }) },
    ...(url ? { sitemap: url.origin + "/sitemap.xml" } : {}),
  };
}
