import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/LessonPlayer";
import { LESSONS, getLesson, lessonNumber } from "@/content/lessons";
import { publicUrl } from "@/lib/site";

export function generateStaticParams() {
  return LESSONS.map((lesson) => ({ lesson: lesson.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lesson: string }>;
}): Promise<Metadata> {
  const { lesson: slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) return {};
  return {
    title: `${lessonNumber(lesson.slug)}. ${lesson.title}`,
    description: lesson.summary,
    alternates: { canonical: publicUrl(`/theory/${lesson.slug}`) },
    openGraph: {
      url: publicUrl(`/theory/${lesson.slug}`),
      images: [publicUrl("/opengraph-image")],
    },
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lesson: string }>;
}) {
  const { lesson: slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();
  const index = LESSONS.findIndex((item) => item.slug === lesson.slug);
  const next = LESSONS[index + 1];

  return (
    <LessonPlayer
      lesson={lesson}
      requestedSlide={null}
      resume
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
