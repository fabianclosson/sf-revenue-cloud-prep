import examsJson from "@/content/exams.json";
import type { Question } from "./types";

export const ALL_QUESTIONS = examsJson as Question[];

export const EXAM_IDS = [1, 2, 3, 4] as const;

export function isExamId(value: number): value is (typeof EXAM_IDS)[number] {
  return EXAM_IDS.includes(value as (typeof EXAM_IDS)[number]);
}

export function getExamQuestions(examId: number): Question[] {
  return ALL_QUESTIONS.filter((question) => question.exam === examId);
}

export function getExamSummaries() {
  return EXAM_IDS.map((id) => {
    const questions = getExamQuestions(id);
    return {
      id,
      questionCount: questions.length,
      multiCount: questions.filter((question) => question.multi > 1).length,
    };
  });
}
