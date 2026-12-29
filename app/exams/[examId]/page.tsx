import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamSession } from "@/components/ExamSession";
import { EXAM_IDS, getExamQuestions, isExamId } from "@/lib/exams";
import { publicUrl } from "@/lib/site";

export function generateStaticParams() {
  return EXAM_IDS.map((examId) => ({ examId: String(examId) }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ examId: string }>;
}): Promise<Metadata> {
  const { examId } = await params;
  return {
    title: `Mock Exam ${examId}`,
    description: `Original 60-question mock exam ${examId} for the Salesforce Certified Revenue Management Consultant exam (Rev-Con-201).`,
    alternates: { canonical: publicUrl(`/exams/${examId}`) },
    openGraph: {
      url: publicUrl(`/exams/${examId}`),
      images: [publicUrl("/opengraph-image")],
    },
  };
}

export default async function ExamPage({
  params,
}: {
  params: Promise<{ examId: string }>;
}) {
  const { examId: raw } = await params;
  const examId = Number(raw);
  if (!isExamId(examId)) notFound();
  const questions = getExamQuestions(examId);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8">
      <ExamSession examId={examId} questions={questions} />
    </main>
  );
}
