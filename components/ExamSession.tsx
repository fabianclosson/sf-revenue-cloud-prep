"use client";

import { useEffect, useMemo, useState } from "react";
import { formatPercent, isQuestionCorrect, scoreExam } from "@/lib/scoring";
import {
  clearAttempt,
  loadAttempt,
  saveAttempt,
  saveHistoryEntry,
} from "@/lib/storage";
import type { AttemptState, ExamMode, Question } from "@/lib/types";

const EXAM_DURATION_MS = 105 * 60 * 1000;

type ReviewFilter = "all" | "wrong" | "flagged";

function createAttempt(examId: number, mode: ExamMode): AttemptState {
  const now = Date.now();
  return {
    examId,
    mode,
    status: "in_progress",
    currentIndex: 0,
    answers: {},
    flagged: [],
    revealed: [],
    remainingMs: EXAM_DURATION_MS,
    paused: false,
    startedAt: now,
    updatedAt: now,
  };
}

function formatTime(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function toggleValue(values: number[], value: number, limit: number): number[] {
  if (values.includes(value)) {
    return values.filter((item) => item !== value);
  }
  if (limit === 1) return [value];
  if (values.length >= limit) return values;
  return [...values, value].sort((a, b) => a - b);
}

export function ExamSession({
  examId,
  questions,
}: {
  examId: number;
  questions: Question[];
}) {
  const [ready, setReady] = useState(false);
  const [attempt, setAttempt] = useState<AttemptState | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const saved = loadAttempt(examId);
      setAttempt(saved);
      setReviewing(saved?.status === "submitted");
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [examId]);

  useEffect(() => {
    if (!attempt) return;
    saveAttempt(attempt);
  }, [attempt]);

  useEffect(() => {
    if (!attempt || attempt.status !== "in_progress" || attempt.mode !== "exam" || attempt.paused) {
      return;
    }
    const timer = window.setInterval(() => {
      setAttempt((current) => {
        if (!current || current.status !== "in_progress" || current.paused) return current;
        const remainingMs = current.remainingMs - 1000;
        if (remainingMs <= 0) {
          return submitAttempt({ ...current, remainingMs: 0 });
        }
        return { ...current, remainingMs, updatedAt: Date.now() };
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // The interval reads the latest attempt through the state updater.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [attempt?.status, attempt?.mode, attempt?.paused]);

  const question = attempt ? questions[attempt.currentIndex] : undefined;
  const selected = question && attempt ? (attempt.answers[question.id] ?? []) : [];
  const result = useMemo(
    () => (attempt?.status === "submitted" ? scoreExam(questions, attempt.answers) : null),
    [attempt, questions],
  );

  function updateAttempt(updater: (current: AttemptState) => AttemptState) {
    setAttempt((current) => (current ? updater(current) : current));
  }

  function start(mode: ExamMode) {
    const next = createAttempt(examId, mode);
    setAttempt(next);
    setReviewing(false);
    setFilter("all");
  }

  function submitAttempt(current: AttemptState): AttemptState {
    const submitted: AttemptState = {
      ...current,
      status: "submitted",
      paused: true,
      submittedAt: Date.now(),
      updatedAt: Date.now(),
    };
    const scored = scoreExam(questions, submitted.answers);
    saveHistoryEntry({
      id: `${examId}-${submitted.submittedAt}`,
      examId,
      mode: submitted.mode,
      correctCount: scored.correctCount,
      total: scored.total,
      percent: scored.percent,
      passed: scored.passed,
      submittedAt: submitted.submittedAt ?? Date.now(),
      durationMs: Date.now() - submitted.startedAt,
    });
    setReviewing(false);
    setConfirmSubmit(false);
    return submitted;
  }

  if (!ready) {
    return <p className="text-ink-muted">Loading exam…</p>;
  }

  if (!attempt) {
    return (
      <StartPanel
        examId={examId}
        questionCount={questions.length}
        onStart={start}
      />
    );
  }

  if (attempt.status === "submitted" && result && !reviewing) {
    return (
      <ResultsPanel
        examId={examId}
        result={result}
        mode={attempt.mode}
        onReview={() => setReviewing(true)}
        onRetake={() => {
          clearAttempt(examId);
          setAttempt(null);
        }}
      />
    );
  }

  if (attempt.status === "submitted" && result && reviewing) {
    return (
      <ReviewPanel
        questions={questions}
        attempt={attempt}
        filter={filter}
        onFilter={setFilter}
        onBack={() => setReviewing(false)}
      />
    );
  }

  if (!question) return null;

  const revealed = attempt.revealed.includes(question.id);
  const unanswered = questions.filter((item) => (attempt.answers[item.id] ?? []).length === 0).length;
  const incomplete = questions.filter(
    (item) => (attempt.answers[item.id] ?? []).length !== item.multi,
  ).length;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_240px]">
      <section className="rounded-3xl border border-line bg-elevated p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-ink-muted">
              Exam {examId} · {attempt.mode === "exam" ? "Exam mode" : "Practice mode"}
            </p>
            <h1 className="font-serif text-2xl">
              Question {attempt.currentIndex + 1} of {questions.length}
            </h1>
          </div>
          {attempt.mode === "exam" ? (
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 font-mono text-sm ${
                  attempt.remainingMs < 5 * 60 * 1000 ? "bg-copper-soft text-copper" : "bg-muted"
                }`}
                aria-live="polite"
              >
                {formatTime(attempt.remainingMs)}
              </span>
              <button
                type="button"
                className="rounded-full border border-line px-3 py-1 text-sm"
                onClick={() =>
                  updateAttempt((current) => ({
                    ...current,
                    paused: !current.paused,
                    updatedAt: Date.now(),
                  }))
                }
              >
                {attempt.paused ? "Resume" : "Pause"}
              </button>
            </div>
          ) : null}
        </div>

        {attempt.paused ? (
          <div className="mt-8 rounded-2xl bg-muted p-8 text-center">
            <p className="font-serif text-2xl">Exam paused</p>
            <p className="mt-2 text-ink-muted">The timer is stopped. Resume when you are ready.</p>
          </div>
        ) : (
          <>
            <p className="mt-5 text-sm font-medium text-primary">{question.domain}</p>
            <p className="mt-2 text-lg leading-8">{question.stem}</p>
            {question.multi > 1 ? (
              <p className="mt-3 text-sm font-semibold text-copper">
                Choose {question.multi} answers. Select exactly {question.multi}.
              </p>
            ) : null}
            <fieldset className="mt-5 space-y-3">
              <legend className="sr-only">Answer choices</legend>
              {question.options.map((option, index) => {
                const checked = selected.includes(index);
                const showKey = revealed;
                const isCorrectOption = question.correct.includes(index);
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer gap-3 rounded-2xl border px-4 py-3 ${
                      showKey && isCorrectOption
                        ? "border-pass bg-accent-soft"
                        : showKey && checked && !isCorrectOption
                          ? "border-fail bg-copper-soft"
                          : checked
                            ? "border-accent bg-accent-soft"
                            : "border-line hover:border-primary"
                    }`}
                  >
                    <input
                      type={question.multi > 1 ? "checkbox" : "radio"}
                      name={question.id}
                      checked={checked}
                      disabled={revealed}
                      onChange={() =>
                        updateAttempt((current) => ({
                          ...current,
                          answers: {
                            ...current.answers,
                            [question.id]: toggleValue(
                              current.answers[question.id] ?? [],
                              index,
                              question.multi,
                            ),
                          },
                          updatedAt: Date.now(),
                        }))
                      }
                    />
                    <span>{option}</span>
                  </label>
                );
              })}
            </fieldset>
            {revealed ? (
              <div className="mt-5 rounded-2xl border border-line bg-muted/70 p-4">
                <p className="font-semibold">
                  {isQuestionCorrect(question, selected) ? "Correct" : "Incorrect"}
                </p>
                <p className="mt-2 leading-7 text-ink-muted">{question.explanation}</p>
              </div>
            ) : null}
          </>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-full border border-line px-4 py-2 text-sm disabled:opacity-40"
            disabled={attempt.currentIndex === 0}
            onClick={() =>
              updateAttempt((current) => ({
                ...current,
                currentIndex: Math.max(0, current.currentIndex - 1),
              }))
            }
          >
            Previous
          </button>
          <button
            type="button"
            className="rounded-full border border-line px-4 py-2 text-sm"
            onClick={() =>
              updateAttempt((current) => ({
                ...current,
                flagged: current.flagged.includes(question.id)
                  ? current.flagged.filter((id) => id !== question.id)
                  : [...current.flagged, question.id],
              }))
            }
          >
            {attempt.flagged.includes(question.id) ? "Unflag" : "Flag for review"}
          </button>
          {attempt.mode === "practice" && !revealed ? (
            <button
              type="button"
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40"
              disabled={selected.length !== question.multi}
              onClick={() =>
                updateAttempt((current) => ({
                  ...current,
                  revealed: [...current.revealed, question.id],
                }))
              }
            >
              Check answer
            </button>
          ) : null}
          <button
            type="button"
            className="rounded-full border border-line px-4 py-2 text-sm disabled:opacity-40"
            disabled={attempt.currentIndex === questions.length - 1}
            onClick={() =>
              updateAttempt((current) => ({
                ...current,
                currentIndex: Math.min(questions.length - 1, current.currentIndex + 1),
              }))
            }
          >
            Next
          </button>
          <button
            type="button"
            className="ml-auto rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg"
            onClick={() => setConfirmSubmit(true)}
          >
            Submit exam
          </button>
        </div>
      </section>

      <aside className="rounded-3xl border border-line bg-elevated p-4">
        <p className="text-sm font-semibold">Question navigator</p>
        <div className="mt-3 grid grid-cols-6 gap-2 lg:grid-cols-5">
          {questions.map((item, index) => {
            const answered = (attempt.answers[item.id] ?? []).length > 0;
            const flagged = attempt.flagged.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  updateAttempt((current) => ({ ...current, currentIndex: index }))
                }
                className={`h-9 rounded-lg text-sm ${
                  index === attempt.currentIndex
                    ? "bg-primary text-on-primary"
                    : flagged
                      ? "bg-copper-soft text-copper"
                      : answered
                        ? "bg-accent-soft text-ink"
                        : "bg-muted text-ink-muted"
                }`}
                aria-label={`Go to question ${index + 1}${flagged ? ", flagged" : ""}`}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-xs leading-5 text-ink-muted">
          Answered questions use the yellow highlight. Flagged questions are
          copper. Unanswered questions stay muted.
        </p>
      </aside>

      {confirmSubmit ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-elevated p-6 shadow-[var(--shadow)]">
            <h2 className="font-serif text-2xl">Submit this exam?</h2>
            <p className="mt-3 text-ink-muted">
              {unanswered} unanswered and {incomplete} incomplete. Multi-select
              questions need the exact number of choices.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                className="rounded-full border border-line px-4 py-2 text-sm"
                onClick={() => setConfirmSubmit(false)}
              >
                Keep working
              </button>
              <button
                type="button"
                className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-ink"
                onClick={() => setAttempt((current) => (current ? submitAttempt(current) : current))}
              >
                Submit now
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function StartPanel({
  examId,
  questionCount,
  onStart,
}: {
  examId: number;
  questionCount: number;
  onStart: (mode: ExamMode) => void;
}) {
  const saved = typeof window !== "undefined" ? loadAttempt(examId) : null;
  return (
    <section className="rounded-3xl border border-line bg-elevated p-6 sm:p-8">
      <p className="text-sm text-ink-muted">Salesforce Certified Revenue Management Consultant</p>
      <h1 className="mt-1 font-serif text-4xl">Exam {examId}</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">
        {questionCount} original questions. Exam mode uses a pausable 105-minute
        timer. Practice mode reveals the answer after each question.
      </p>
      {saved?.status === "in_progress" ? (
        <p className="mt-4 rounded-2xl bg-accent-soft px-4 py-3 text-sm">
          You have an unfinished attempt in this browser. Starting a new mode
          replaces it.
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
          onClick={() => onStart("exam")}
        >
          Start exam mode
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
          onClick={() => onStart("practice")}
        >
          Start practice mode
        </button>
      </div>
    </section>
  );
}

function ResultsPanel({
  examId,
  result,
  mode,
  onReview,
  onRetake,
}: {
  examId: number;
  result: ReturnType<typeof scoreExam>;
  mode: ExamMode;
  onReview: () => void;
  onRetake: () => void;
}) {
  return (
    <section className="rounded-3xl border border-line bg-elevated p-6 sm:p-8" data-testid="exam-results">
      <p className="text-sm text-ink-muted">
        Exam {examId} · {mode === "exam" ? "Exam mode" : "Practice mode"}
      </p>
      <h1 className="mt-1 font-serif text-4xl">Results</h1>
      <div className="mt-6 flex flex-wrap items-end gap-6">
        <p className="font-serif text-6xl tabular-nums">{formatPercent(result.percent)}</p>
        <p className={`text-2xl font-semibold ${result.passed ? "text-pass" : "text-fail"}`}>
          {result.passed ? "Pass" : "Fail"} · {result.correctCount}/{result.total}
        </p>
      </div>
      <p className="mt-2 text-ink-muted">Passing score is {result.passingPercent}%.</p>
      <h2 className="mt-8 font-serif text-2xl">Domain breakdown</h2>
      <ul className="mt-4 space-y-3">
        {result.domains.map((domain) => (
          <li key={domain.domain}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{domain.domain}</span>
              <span className="tabular-nums text-ink-muted">
                {domain.correct}/{domain.total} · {formatPercent(domain.percent)}
              </span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-accent"
                style={{ width: `${domain.percent}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink"
          onClick={onReview}
        >
          Review answers
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold"
          onClick={onRetake}
        >
          Retake exam
        </button>
      </div>
    </section>
  );
}

function ReviewPanel({
  questions,
  attempt,
  filter,
  onFilter,
  onBack,
}: {
  questions: Question[];
  attempt: AttemptState;
  filter: ReviewFilter;
  onFilter: (filter: ReviewFilter) => void;
  onBack: () => void;
}) {
  const visible = questions.filter((question) => {
    const correct = isQuestionCorrect(question, attempt.answers[question.id]);
    if (filter === "wrong") return !correct;
    if (filter === "flagged") return attempt.flagged.includes(question.id);
    return true;
  });

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl">Review</h1>
        <button type="button" className="rounded-full border border-line px-4 py-2 text-sm" onClick={onBack}>
          Back to results
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {(["all", "wrong", "flagged"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onFilter(value)}
            className={`rounded-full px-4 py-1.5 text-sm ${
              filter === value ? "bg-accent text-accent-ink" : "border border-line"
            }`}
          >
            {value === "all" ? "All questions" : value === "wrong" ? "Wrong only" : "Flagged only"}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="rounded-2xl border border-line bg-elevated p-5 text-ink-muted">
          No questions match this filter.
        </p>
      ) : null}
      {visible.map((question, index) => {
        const selected = attempt.answers[question.id] ?? [];
        const correct = isQuestionCorrect(question, selected);
        return (
          <article key={question.id} className="rounded-3xl border border-line bg-elevated p-5">
            <p className="text-sm text-ink-muted">
              {question.id} · {question.domain}
              {attempt.flagged.includes(question.id) ? " · Flagged" : ""}
            </p>
            <h2 className="mt-2 text-lg leading-8">{question.stem}</h2>
            <ul className="mt-4 space-y-2">
              {question.options.map((option, optionIndex) => {
                const userPicked = selected.includes(optionIndex);
                const isCorrect = question.correct.includes(optionIndex);
                return (
                  <li
                    key={option}
                    className={`rounded-2xl border px-4 py-3 ${
                      isCorrect
                        ? "border-pass bg-accent-soft"
                        : userPicked
                          ? "border-fail bg-copper-soft"
                          : "border-line"
                    }`}
                  >
                    {option}
                    {userPicked ? " · Your answer" : ""}
                    {isCorrect ? " · Correct" : ""}
                  </li>
                );
              })}
            </ul>
            <p className={`mt-4 font-semibold ${correct ? "text-pass" : "text-fail"}`}>
              {correct ? "Correct" : selected.length === 0 ? "Unanswered" : "Incorrect"}
            </p>
            <p className="mt-2 leading-7 text-ink-muted">{question.explanation}</p>
            <p className="sr-only">Review item {index + 1}</p>
          </article>
        );
      })}
    </section>
  );
}
