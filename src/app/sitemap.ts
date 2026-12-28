import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";

const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/updates", priority: 0.9, changeFrequency: "weekly" },
  { path: "/partners", priority: 0.7, changeFrequency: "monthly" },
  { path: "/donate", priority: 0.7, changeFrequency: "monthly" },
  { path: "/subscribe", priority: 0.5, changeFrequency: "monthly" },
  { path: "/updates/durango-to-host-2030-worlds", priority: 0.6, changeFrequency: "monthly" },
  { path: "/accessibility", priority: 0.3, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
