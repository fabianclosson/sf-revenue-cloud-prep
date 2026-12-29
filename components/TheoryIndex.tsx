"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { lessonHref, type Lesson } from "@/lib/lessons";
import {
  clearTheoryProgress,
  completionPercent,
  emptyProgress,
  lessonState,
  loadTheoryProgress,
  resumeTarget,
  type TheoryProgress,
} from "@/lib/theory-progress";

export function TheoryIndex({
  lessons,
}: {
  lessons: Array<Pick<Lesson, "slug" | "title" | "summary" | "weight" | "minutes"> & { slides: number }>;
}) {
  const [progress, setProgress] = useState<TheoryProgress>(emptyProgress());
  const [ready, setReady] = useState(false);
  const slugs = lessons.map((lesson) => lesson.slug);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setProgress(loadTheoryProgress());
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const percent = completionPercent(progress, slugs);
  const resume = resumeTarget(progress, slugs);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-line bg-elevated p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Theory progress</p>
            <p className="mt-1 font-serif text-4xl tabular-nums">{ready ? `${percent}%` : "—"}</p>
            <p className="mt-1 text-sm text-ink-muted">
              {slugs.filter((slug) => progress.lessons[slug]?.completed).length} of {slugs.length} lessons complete.
              Saved in this browser only.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {resume ? (
              <Link
                href={lessonHref(resume.slug, resume.slide)}
                className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink"
              >
                Continue where you left off
              </Link>
            ) : (
              <Link
                href={lessonHref(lessons[0]?.slug ?? "start")}
                className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink"
              >
                Start the first lesson
              </Link>
            )}
            <button
              type="button"
              className="rounded-full border border-line px-4 py-2 text-sm font-semibold"
              onClick={() => {
                if (!window.confirm("Reset theory progress in this browser?")) return;
                clearTheoryProgress();
                setProgress(emptyProgress());
              }}
            >
              Reset progress
            </button>
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted" aria-hidden="true">
          <div className="h-full rounded-full bg-accent" style={{ width: `${ready ? percent : 0}%` }} />
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        {lessons.map((lesson) => {
          const state = lessonState(progress, lesson.slug);
          const started = Boolean(progress.lessons[lesson.slug]);
          const label = state.completed ? "Complete" : started ? `Slide ${state.slide} of ${lesson.slides}` : "Not started";
          return (
            <Link
              key={lesson.slug}
              href={lessonHref(lesson.slug, started ? state.slide : 1)}
              className="rounded-3xl border border-line bg-elevated p-5 hover:border-primary"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-ink-muted">
                    {lesson.weight ? `${lesson.weight}% of the exam` : "Study lesson"}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl">{lesson.title}</h2>
                </div>
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">{label}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{lesson.summary}</p>
              <p className="mt-3 text-sm text-ink-muted">
                {lesson.slides} slides · about {lesson.minutes} min
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
