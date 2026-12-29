"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { lessonHref, lessonSlideCount, type Lesson } from "@/lib/lessons";
import {
  lessonState,
  loadTheoryProgress,
  markLessonComplete,
  recordCheck,
  recordSlide,
  saveTheoryProgress,
} from "@/lib/theory-progress";
import { SlideBlocks } from "./SlideBlocks";

function clampSlide(value: number, total: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.min(total, Math.max(1, Math.trunc(value)));
}

export function LessonPlayer({
  lesson,
  requestedSlide,
  resume,
  nextLesson,
  lessonNumber,
  lessonCount,
}: {
  lesson: Lesson;
  requestedSlide: number | null;
  resume: boolean;
  lessonNumber: number;
  lessonCount: number;
  nextLesson: { slug: string; title: string; number: number } | null;
}) {
  const router = useRouter();
  const total = lessonSlideCount(lesson);
  const [slide, setSlide] = useState(requestedSlide ?? 1);
  const [ready, setReady] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [revealed, setRevealed] = useState<string[]>([]);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const progress = loadTheoryProgress();
      const saved = lessonState(progress, lesson.slug);
      const start = requestedSlide ?? (resume ? saved.slide : 1);
      const nextSlide = clampSlide(start, total);
      setSlide(nextSlide);
      setCompleted(saved.completed);
      setAnswers(saved.checks ?? {});
      setRevealed(Object.keys(saved.checks ?? {}));
      saveTheoryProgress(recordSlide(progress, lesson.slug, nextSlide));
      setReady(true);
      if (resume && nextSlide > 1 && requestedSlide == null) {
        router.replace(lessonHref(lesson.slug, nextSlide));
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [lesson.slug, requestedSlide, resume, router, total]);

  const goTo = useCallback(
    (next: number) => {
      const clamped = clampSlide(next, total);
      setSlide(clamped);
      const progress = loadTheoryProgress();
      saveTheoryProgress(recordSlide(progress, lesson.slug, clamped));
      router.replace(lessonHref(lesson.slug, clamped));
    },
    [lesson.slug, router, total],
  );

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(slide + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(slide - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo, slide]);

  const contentCount = lesson.slides.length;
  const checkIndex = slide - contentCount - 1;
  const currentSlide = slide <= contentCount ? lesson.slides[slide - 1] : null;
  const currentCheck = checkIndex >= 0 && checkIndex < lesson.checks.length ? lesson.checks[checkIndex] : null;
  const onCompleteSlide = slide === total;
  const percent = Math.round((slide / total) * 100);

  const checkResult = useMemo(() => {
    if (!currentCheck) return null;
    const selected = answers[currentCheck.id] ?? [];
    const exact =
      selected.length === currentCheck.correct.length &&
      currentCheck.correct.every((value) => selected.includes(value));
    return { selected, exact };
  }, [answers, currentCheck]);

  function toggleOption(optionIndex: number) {
    if (!currentCheck || revealed.includes(currentCheck.id)) return;
    const current = answers[currentCheck.id] ?? [];
    let next: number[];
    if (currentCheck.multi === 1) next = [optionIndex];
    else if (current.includes(optionIndex)) next = current.filter((item) => item !== optionIndex);
    else if (current.length >= currentCheck.multi) next = current;
    else next = [...current, optionIndex].sort((a, b) => a - b);
    setAnswers((value) => ({ ...value, [currentCheck.id]: next }));
  }

  function revealCheck() {
    if (!currentCheck) return;
    const selected = answers[currentCheck.id] ?? [];
    setRevealed((value) => (value.includes(currentCheck.id) ? value : [...value, currentCheck.id]));
    const progress = loadTheoryProgress();
    saveTheoryProgress(recordCheck(progress, lesson.slug, currentCheck.id, selected));
  }

  function completeLesson() {
    const progress = loadTheoryProgress();
    saveTheoryProgress(markLessonComplete(progress, lesson.slug, total));
    setCompleted(true);
  }

  return (
    <div
      className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-6"
      onTouchStart={(event) => {
        const touch = event.changedTouches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        if (!start) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        touchStart.current = null;
        if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
        goTo(dx < 0 ? slide + 1 : slide - 1);
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-ink-muted">
            <Link href="/theory" className="font-semibold text-primary">
              Theory
            </Link>
            {` · Lesson ${lessonNumber} of ${lessonCount}`}
            {lesson.weight ? ` · ${lesson.weight}%` : ""}
          </p>
          <h1 className="font-serif text-3xl">
            {lessonNumber}.{"\u00A0"}
            {lesson.title}
          </h1>
        </div>
        <p className="rounded-full bg-muted px-3 py-1 text-sm tabular-nums" aria-live="polite">
          {ready ? `${slide}/${total}` : `–/${total}`}
        </p>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={slide}
        aria-label="Lesson progress"
      >
        <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
      </div>

      <article className="rounded-3xl border border-line bg-elevated p-5 sm:p-7">
        {currentSlide ? (
          <>
            <h2 className="font-serif text-2xl">{currentSlide.title}</h2>
            <div className="mt-4">
              <SlideBlocks blocks={currentSlide.blocks} />
            </div>
            <p className="mt-5 rounded-2xl bg-accent-soft px-4 py-3 text-sm leading-6">
              <span className="font-semibold">Key takeaway. </span>
              {currentSlide.takeaway}
            </p>
          </>
        ) : null}

        {currentCheck && checkResult ? (
          <>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">Quick check</p>
            <h2 className="mt-2 font-serif text-2xl">{currentCheck.stem}</h2>
            {currentCheck.multi > 1 ? (
              <p className="mt-2 text-sm font-semibold text-copper">Choose {currentCheck.multi}.</p>
            ) : null}
            <fieldset className="mt-4 space-y-3">
              <legend className="sr-only">Answer choices</legend>
              {currentCheck.options.map((option, index) => {
                const selected = checkResult.selected.includes(index);
                const show = revealed.includes(currentCheck.id);
                const correct = currentCheck.correct.includes(index);
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer gap-3 rounded-2xl border px-4 py-3 ${
                      show && correct
                        ? "border-pass bg-accent-soft"
                        : show && selected && !correct
                          ? "border-fail bg-copper-soft"
                          : selected
                            ? "border-accent bg-accent-soft"
                            : "border-line"
                    }`}
                  >
                    <input
                      type={currentCheck.multi > 1 ? "checkbox" : "radio"}
                      name={currentCheck.id}
                      checked={selected}
                      disabled={show}
                      onChange={() => toggleOption(index)}
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </fieldset>
            {revealed.includes(currentCheck.id) ? (
              <p className="mt-4 text-sm leading-6 text-ink-muted">
                {checkResult.exact ? "Correct. " : "Not quite. "}
                {currentCheck.explanation}
              </p>
            ) : (
              <button
                type="button"
                className="mt-4 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary"
                onClick={revealCheck}
              >
                Check answer
              </button>
            )}
          </>
        ) : null}

        {onCompleteSlide ? (
          <>
            <h2 className="font-serif text-2xl">Lesson complete?</h2>
            <p className="mt-3 leading-7 text-ink-muted">
              You reached the end of {lesson.title}. Mark it complete to update your theory progress.
              You can reopen any slide later.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
                onClick={completeLesson}
              >
                {completed ? "Lesson marked complete" : "Mark lesson complete"}
              </button>
              {nextLesson ? (
                <Link
                  href={lessonHref(nextLesson.slug)}
                  className="rounded-full bg-accent px-5 py-3 text-center text-base font-semibold text-accent-ink"
                >
                  Next lesson: {nextLesson.number}. {nextLesson.title}
                </Link>
              ) : (
                <Link
                  href="/exams"
                  className="rounded-full bg-accent px-5 py-3 text-center text-base font-semibold text-accent-ink"
                >
                  Take a mock exam
                </Link>
              )}
            </div>
          </>
        ) : null}
      </article>

      <div className="sticky bottom-3 flex items-center justify-between gap-3 rounded-full border border-line bg-elevated/95 px-3 py-2 shadow-[var(--shadow)] backdrop-blur">
        <button
          type="button"
          className="rounded-full px-4 py-2 text-sm font-semibold disabled:opacity-40"
          onClick={() => goTo(slide - 1)}
          disabled={slide <= 1}
        >
          Previous
        </button>
        <p className="text-xs text-ink-muted">Arrow keys or swipe</p>
        <button
          type="button"
          className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-on-primary disabled:opacity-40"
          onClick={() => goTo(slide + 1)}
          disabled={slide >= total}
        >
          Next
        </button>
      </div>
    </div>
  );
}
