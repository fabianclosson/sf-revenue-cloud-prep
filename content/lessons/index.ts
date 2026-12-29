import { assetsLesson } from "./assets";
import { catalogLesson } from "./catalog";
import { cheatSheetLesson } from "./cheat-sheet";
import { contractsLesson } from "./contracts";
import { cpqLesson } from "./cpq";
import { invoicesLesson } from "./invoices";
import { platformLesson } from "./platform";
import { readinessLesson } from "./readiness";
import { startLesson } from "./start";
import type { Lesson } from "@/lib/lessons";

export const LESSONS: Lesson[] = [
  startLesson,
  platformLesson,
  readinessLesson,
  catalogLesson,
  cpqLesson,
  contractsLesson,
  assetsLesson,
  invoicesLesson,
  cheatSheetLesson,
];

export const LESSON_SLUGS = LESSONS.map((lesson) => lesson.slug);

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug);
}

export function lessonNumber(slug: string): number {
  return LESSON_SLUGS.indexOf(slug) + 1;
}

