import type { MetadataRoute } from "next";
import { blogItems } from "@/src/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://axioslab.com.br";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/blog/`, changeFrequency: "weekly", priority: 0.8 },
    ...blogItems.map((item) => ({
      url: `${base}${item.href}`,
      lastModified: item.date,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
