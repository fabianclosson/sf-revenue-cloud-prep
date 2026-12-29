import type { MetadataRoute } from "next";
import { LESSONS } from "@/content/lessons";
import { EXAM_IDS } from "@/lib/exams";
import { publicUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: publicUrl(), changeFrequency: "weekly", priority: 1 },
    { url: publicUrl("/theory"), changeFrequency: "weekly", priority: 0.9 },
    { url: publicUrl("/theory/reference"), changeFrequency: "weekly", priority: 0.7 },
    ...LESSONS.map((lesson) => ({
      url: publicUrl(`/theory/${lesson.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    { url: publicUrl("/exams"), changeFrequency: "weekly", priority: 0.9 },
    ...EXAM_IDS.map((id) => ({
      url: publicUrl(`/exams/${id}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
