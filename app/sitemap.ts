import type { MetadataRoute } from "next";
import { EXAM_IDS } from "@/lib/exams";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/theory`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/exams`, changeFrequency: "weekly", priority: 0.9 },
    ...EXAM_IDS.map((id) => ({
      url: `${base}/exams/${id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
