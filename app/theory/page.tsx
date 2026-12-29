import type { Metadata } from "next";
import Link from "next/link";
import { TheoryIndex } from "@/components/TheoryIndex";
import { LESSONS, lessonNumber } from "@/content/lessons";
import { lessonSlideCount } from "@/lib/lessons";
import { publicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Theory lessons",
  description:
    "Bite-sized Revenue Management Consultant lessons for all seven Summer '25 domains, with saved progress and a full reference page.",
  alternates: { canonical: publicUrl("/theory") },
  openGraph: { url: publicUrl("/theory"), images: [publicUrl("/opengraph-image")] },
};

export default function TheoryPage() {
  const lessons = LESSONS.map((lesson) => ({
    slug: lesson.slug,
    number: lessonNumber(lesson.slug),
    title: lesson.title,
    summary: lesson.summary,
    weight: lesson.weight,
    minutes: lesson.minutes,
    slides: lessonSlideCount(lesson),
  }));

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Study guide</p>
          <h1 className="mt-1 font-serif text-4xl">Theory lessons</h1>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Short slides for each exam domain. Progress stays in this browser, and the full
            reference page keeps the complete guide for reading or printing.
          </p>
        </div>
        <Link href="/theory/reference" className="text-sm font-semibold text-primary">
          Full reference / print view
        </Link>
      </div>
      <TheoryIndex lessons={lessons} />
    </main>
  );
}
