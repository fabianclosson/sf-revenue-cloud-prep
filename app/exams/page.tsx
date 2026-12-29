import type { Metadata } from "next";
import Link from "next/link";
import { ExamHistory } from "@/components/ExamHistory";
import { getExamSummaries } from "@/lib/exams";
import { publicUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mock exams",
  description:
    "Four original 60-question mock exams for the Salesforce Certified Revenue Management Consultant exam (Rev-Con-201), with timed exam mode, practice mode, scoring, and review.",
  alternates: { canonical: publicUrl("/exams") },
  openGraph: { url: publicUrl("/exams"), images: [publicUrl("/opengraph-image")] },
};

export default function ExamsPage() {
  const exams = getExamSummaries();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10">
      <div>
        <h1 className="font-serif text-4xl tracking-tight">Mock exams</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">
          Each exam has 60 original questions. Exam mode is timed for 105 minutes.
          Practice mode reveals the answer after each question. Attempts stay in
          this browser.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {exams.map((exam) => (
          <Link
            key={exam.id}
            href={`/exams/${exam.id}`}
            className="rounded-3xl border border-line bg-elevated p-6 hover:border-primary"
          >
            <p className="text-sm text-ink-muted">Rev-Con-201</p>
            <h2 className="mt-1 font-serif text-3xl">Exam {exam.id}</h2>
            <p className="mt-3 text-ink-muted">
              {exam.questionCount} questions · {exam.multiCount} multi-select · 105
              minutes in exam mode
            </p>
          </Link>
        ))}
      </div>
      <ExamHistory />
    </main>
  );
}
