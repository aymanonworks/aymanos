import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// One page: every app lives on "/" (shareable ?app= links render the same HTML).
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, changeFrequency: "monthly", priority: 1 }];
}
