import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/LessonPlayer";
import { LESSONS, getLesson, lessonNumber } from "@/content/lessons";
import { lessonSlideCount } from "@/lib/lessons";
import { publicUrl } from "@/lib/site";

export function generateStaticParams() {
  return LESSONS.flatMap((lesson) =>
    Array.from({ length: lessonSlideCount(lesson) }, (_, index) => ({
      lesson: lesson.slug,
      slide: String(index + 1),
    })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string; slide: string }>;
}): Promise<Metadata> {
  const { lesson: slug, slide } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};
  const path = `/theory/${lesson.slug}/${slide}`;
  return {
    title: `${lessonNumber(lesson.slug)}. ${lesson.title} · slide ${slide}`,
    description: lesson.summary,
    alternates: { canonical: publicUrl(path) },
    openGraph: { url: publicUrl(path), images: [publicUrl("/opengraph-image")] },
  };
}

export default async function LessonSlidePage({
  params,
}: {
  params: Promise<{ lesson: string; slide: string }>;
}) {
  const { lesson: slug, slide } = await params;
  const lesson = getLesson(slug);
  const slideNumber = Number(slide);
  if (!lesson || !Number.isInteger(slideNumber) || slideNumber < 1 || slideNumber > lessonSlideCount(lesson)) {
    notFound();
  }
  const index = LESSONS.findIndex((item) => item.slug === lesson.slug);
  const next = LESSONS[index + 1];

  return (
    <LessonPlayer
      lesson={lesson}
      requestedSlide={slideNumber}
      resume={false}
      lessonNumber={lessonNumber(lesson.slug)}
      lessonCount={LESSONS.length}
      nextLesson={
        next
          ? { slug: next.slug, title: next.title, number: lessonNumber(next.slug) }
          : null
      }
    />
  );
}
