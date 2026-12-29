"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPercent } from "@/lib/scoring";
import { loadHistory } from "@/lib/storage";
import type { HistoryEntry } from "@/lib/types";

export function ExamHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setHistory(loadHistory());
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (history.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-line p-6 text-ink-muted">
        No saved attempts yet. Finish a mock exam to see your history here.
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-line bg-elevated p-6">
      <h2 className="font-serif text-2xl">Recent attempts</h2>
      <ul className="mt-4 divide-y divide-line">
        {history.map((entry) => (
          <li key={entry.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-medium">
                Exam {entry.examId} · {entry.mode === "exam" ? "Exam mode" : "Practice"}
              </p>
              <p className="text-sm text-ink-muted">
                {new Date(entry.submittedAt).toLocaleString()}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className={entry.passed ? "font-semibold text-pass" : "font-semibold text-fail"}>
                {formatPercent(entry.percent)} · {entry.passed ? "Pass" : "Fail"}
              </span>
              <Link href={`/exams/${entry.examId}`} className="text-sm font-semibold text-accent-strong">
                Open
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
