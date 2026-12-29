import { DOMAIN_NAMES, type DomainName, type DomainScore, type Question, type ScoreResult } from "./types";

export const PASSING_PERCENT = 63;

export function normalizeSelection(selected: number[] | undefined): number[] {
  if (!selected) return [];
  return [...new Set(selected)].sort((a, b) => a - b);
}

export function isExactMatch(
  selected: number[] | undefined,
  correct: number[],
): boolean {
  const left = normalizeSelection(selected);
  const right = normalizeSelection(correct);
  if (left.length !== right.length) return false;
  return left.every((value, index) => value === right[index]);
}

export function isQuestionCorrect(
  question: Question,
  selected: number[] | undefined,
): boolean {
  const normalized = normalizeSelection(selected);
  if (normalized.length !== question.multi) return false;
  if (question.correct.length !== question.multi) return false;
  return isExactMatch(normalized, question.correct);
}

export function scoreExam(
  questions: Question[],
  answers: Record<string, number[]>,
): ScoreResult {
  const domainTotals = new Map<DomainName, { correct: number; total: number }>();
  for (const domain of DOMAIN_NAMES) {
    domainTotals.set(domain, { correct: 0, total: 0 });
  }

  let correctCount = 0;
  for (const question of questions) {
    const bucket = domainTotals.get(question.domain) ?? { correct: 0, total: 0 };
    bucket.total += 1;
    if (isQuestionCorrect(question, answers[question.id])) {
      bucket.correct += 1;
      correctCount += 1;
    }
    domainTotals.set(question.domain, bucket);
  }

  const total = questions.length;
  const percent = total === 0 ? 0 : (correctCount / total) * 100;
  const domains: DomainScore[] = DOMAIN_NAMES.map((domain) => {
    const bucket = domainTotals.get(domain) ?? { correct: 0, total: 0 };
    return {
      domain,
      correct: bucket.correct,
      total: bucket.total,
      percent: bucket.total === 0 ? 0 : (bucket.correct / bucket.total) * 100,
    };
  }).filter((entry) => entry.total > 0);

  return {
    correctCount,
    total,
    percent,
    passed: percent >= PASSING_PERCENT,
    passingPercent: PASSING_PERCENT,
    domains,
  };
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1).replace(/\.0$/, "")}%`;
}
