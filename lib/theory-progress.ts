export const THEORY_PROGRESS_KEY = "revcon.theory";

export type LessonProgress = {
  slide: number;
  completed: boolean;
  checks: Record<string, number[]>;
};

export type TheoryProgress = {
  lastLesson: string | null;
  lessons: Record<string, LessonProgress>;
};

export function emptyProgress(): TheoryProgress {
  return { lastLesson: null, lessons: {} };
}

export function emptyLessonProgress(): LessonProgress {
  return { slide: 1, completed: false, checks: {} };
}

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function loadTheoryProgress(): TheoryProgress {
  if (!canUseStorage()) return emptyProgress();
  try {
    const raw = window.localStorage.getItem(THEORY_PROGRESS_KEY);
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as TheoryProgress;
    if (!parsed || typeof parsed !== "object" || !parsed.lessons) return emptyProgress();
    return {
      lastLesson: typeof parsed.lastLesson === "string" ? parsed.lastLesson : null,
      lessons: parsed.lessons,
    };
  } catch {
    return emptyProgress();
  }
}

export function saveTheoryProgress(progress: TheoryProgress): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(THEORY_PROGRESS_KEY, JSON.stringify(progress));
}

export function clearTheoryProgress(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(THEORY_PROGRESS_KEY);
}

export function lessonState(
  progress: TheoryProgress,
  slug: string,
): LessonProgress {
  return progress.lessons[slug] ?? emptyLessonProgress();
}

export function recordSlide(
  progress: TheoryProgress,
  slug: string,
  slide: number,
): TheoryProgress {
  const current = lessonState(progress, slug);
  return {
    lastLesson: slug,
    lessons: {
      ...progress.lessons,
      [slug]: { ...current, slide },
    },
  };
}

export function recordCheck(
  progress: TheoryProgress,
  slug: string,
  checkId: string,
  answer: number[],
): TheoryProgress {
  const current = lessonState(progress, slug);
  return {
    lastLesson: slug,
    lessons: {
      ...progress.lessons,
      [slug]: {
        ...current,
        checks: { ...current.checks, [checkId]: answer },
      },
    },
  };
}

export function markLessonComplete(
  progress: TheoryProgress,
  slug: string,
  slide: number,
): TheoryProgress {
  const current = lessonState(progress, slug);
  return {
    lastLesson: slug,
    lessons: {
      ...progress.lessons,
      [slug]: { ...current, slide, completed: true },
    },
  };
}

export function completionPercent(
  progress: TheoryProgress,
  slugs: string[],
): number {
  if (slugs.length === 0) return 0;
  const done = slugs.filter((slug) => progress.lessons[slug]?.completed).length;
  return Math.round((done / slugs.length) * 100);
}

export function resumeTarget(
  progress: TheoryProgress,
  slugs: string[],
): { slug: string; slide: number } | null {
  if (progress.lastLesson && slugs.includes(progress.lastLesson)) {
    const state = lessonState(progress, progress.lastLesson);
    if (!state.completed || state.slide > 1) {
      return { slug: progress.lastLesson, slide: Math.max(1, state.slide) };
    }
  }
  const unfinished = slugs.find((slug) => {
    const state = progress.lessons[slug];
    return state && !state.completed;
  });
  if (unfinished) {
    return { slug: unfinished, slide: Math.max(1, lessonState(progress, unfinished).slide) };
  }
  const started = slugs.some((slug) => progress.lessons[slug]);
  if (!started) return null;
  const next = slugs.find((slug) => !progress.lessons[slug]?.completed);
  return next ? { slug: next, slide: 1 } : null;
}
