import type { DomainName } from "./types";

export type SlideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "steps"; items: string[] }
  | {
      type: "callout";
      tone: "known" | "new" | "trap" | "decision" | "tip";
      title: string;
      text?: string;
      items?: string[];
    };

export type LessonSlide = {
  id: string;
  title: string;
  takeaway: string;
  blocks: SlideBlock[];
};

export type LessonCheck = {
  id: string;
  stem: string;
  options: string[];
  correct: number[];
  multi: number;
  explanation: string;
};

export type Lesson = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  domain?: DomainName;
  weight?: number;
  minutes: number;
  slides: LessonSlide[];
  checks: LessonCheck[];
};

export function lessonSlideCount(lesson: Lesson): number {
  return lesson.slides.length + lesson.checks.length + 1;
}

export function lessonHref(slug: string, slide?: number): string {
  if (!slide || slide <= 1) return `/theory/${slug}`;
  return `/theory/${slug}/${slide}`;
}
