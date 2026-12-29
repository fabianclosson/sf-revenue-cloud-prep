export const DOMAIN_NAMES = [
  "Platform Concepts",
  "Implementation Readiness",
  "Catalog Management",
  "Configure, Price, Quote",
  "Contracts and Orders",
  "Asset Management",
  "Invoice Management",
] as const;

export type DomainName = (typeof DOMAIN_NAMES)[number];

export type Question = {
  id: string;
  exam: number;
  domain: DomainName;
  stem: string;
  options: string[];
  correct: number[];
  multi: number;
  explanation: string;
};

export type ExamMode = "exam" | "practice";

export type AttemptStatus = "in_progress" | "submitted";

export type AttemptState = {
  examId: number;
  mode: ExamMode;
  status: AttemptStatus;
  currentIndex: number;
  answers: Record<string, number[]>;
  flagged: string[];
  revealed: string[];
  remainingMs: number;
  paused: boolean;
  startedAt: number;
  updatedAt: number;
  submittedAt?: number;
};

export type DomainScore = {
  domain: DomainName;
  correct: number;
  total: number;
  percent: number;
};

export type ScoreResult = {
  correctCount: number;
  total: number;
  percent: number;
  passed: boolean;
  passingPercent: number;
  domains: DomainScore[];
};

export type HistoryEntry = {
  id: string;
  examId: number;
  mode: ExamMode;
  correctCount: number;
  total: number;
  percent: number;
  passed: boolean;
  submittedAt: number;
  durationMs: number;
};
