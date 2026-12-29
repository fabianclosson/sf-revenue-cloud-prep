import Image from "next/image";
import Link from "next/link";
import { ContinueTheory } from "@/components/ContinueTheory";
import { Disclaimer } from "@/components/Disclaimer";
import { DomainBars } from "@/components/DomainBars";
import { getExamSummaries } from "@/lib/exams";
import { EXAM_FACTS, publicUrl, withBasePath } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: publicUrl() },
  openGraph: { url: publicUrl(), images: [publicUrl("/opengraph-image")] },
};

const facts = [
  { label: "Questions", value: "60 scored", detail: "Up to 5 unscored" },
  { label: "Time", value: "105 min", detail: "Timed mock exams" },
  { label: "Passing score", value: "63%", detail: "38 of 60 correct" },
  { label: "Fee", value: "US$200", detail: "Retake US$100" },
];

export default function HomePage() {
  const exams = getExamSummaries();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            Summer &apos;25 · {EXAM_FACTS.code}
          </p>
          <h1 className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Prepare for the Salesforce Certified Revenue Management Consultant exam
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-muted">
            Study the seven official domains, then sit four original 60-question
            mock exams modeled on {EXAM_FACTS.title} (formerly {EXAM_FACTS.formerTitle}).
            The Summer &apos;25 exam guide body refers to this credential as the
            Agentforce Revenue Management Consultant exam.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/theory"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink hover:bg-accent-strong"
            >
              Study the lessons
            </Link>
            <ContinueTheory />
            <Link
              href="/exams"
              className="rounded-full border border-line bg-elevated px-5 py-2.5 text-sm font-semibold hover:border-primary"
            >
              Start a mock exam
            </Link>
          </div>
        </div>
        <aside className="rounded-3xl border border-line bg-elevated p-5 shadow-[var(--shadow)]">
          <div className="mb-4 flex justify-center">
            <Image
              src={withBasePath("/badge.png")}
              alt="Salesforce Certified Revenue Management Consultant badge"
              width={220}
              height={220}
              className="h-44 w-44 sm:h-52 sm:w-52"
              priority
            />
          </div>
          <h2 className="font-serif text-xl">Exam facts</h2>
          <dl className="mt-4 grid grid-cols-2 gap-3">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl bg-muted/70 p-3">
                <dt className="text-xs uppercase tracking-wide text-ink-muted">{fact.label}</dt>
                <dd className="mt-1 text-lg font-semibold">{fact.value}</dd>
                <dd className="text-sm text-ink-muted">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="rounded-3xl border border-line bg-elevated p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
              From public candidate reports
            </p>
            <h2 className="mt-1 font-serif text-2xl">Top community tips</h2>
          </div>
          <Link href="/theory/start/5" className="text-sm font-semibold text-primary">
            Read community exam tips
          </Link>
        </div>
        <ul className="mt-4 grid gap-3 md:grid-cols-2">
          <li className="rounded-2xl bg-primary-soft px-4 py-3 text-sm leading-6">
            CML and business APIs showed up as specific questions. Study the role of each API, not payloads.
          </li>
          <li className="rounded-2xl bg-accent-soft px-4 py-3 text-sm leading-6">
            Contract management was a gray area. Study the contract lifecycle, not only clause libraries.
          </li>
          <li className="rounded-2xl bg-cloud-soft px-4 py-3 text-sm leading-6">
            Questions span the whole lifecycle. Do not skip Invoice Management just because it is 7%.
          </li>
          <li className="rounded-2xl bg-muted px-4 py-3 text-sm leading-6">
            Get a hands-on org early, and practice CML by clicking through it rather than only reading.
          </li>
        </ul>
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-line bg-elevated p-6">
          <h2 className="font-serif text-2xl">Domain weights</h2>
          <p className="mt-2 text-ink-muted">
            Each mock exam follows the official Summer &apos;25 weighting, with 60
            scored questions distributed across the seven domains.
          </p>
          <div className="mt-5">
            <DomainBars />
          </div>
        </div>
        <div className="rounded-3xl border border-line bg-elevated p-6">
          <h2 className="font-serif text-2xl">How to use this site</h2>
          <ol className="mt-4 space-y-4 text-ink-muted">
            <li>
              <span className="font-semibold text-ink">1. Study the theory lessons.</span>{" "}
              Move through short slides for each domain. Progress is saved in this
              browser, and the full reference page stays available for printing.
            </li>
            <li>
              <span className="font-semibold text-ink">2. Take a timed mock exam.</span>{" "}
              Exam mode uses a 105-minute countdown, one question at a time, and a
              63% pass mark.
            </li>
            <li>
              <span className="font-semibold text-ink">3. Review every miss.</span>{" "}
              After you submit, filter to wrong or flagged questions and read the
              original explanations.
            </li>
            <li>
              <span className="font-semibold text-ink">4. Repeat in practice mode.</span>{" "}
              Practice mode reveals the answer after each question. Progress stays
              in this browser only.
            </li>
          </ol>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <h2 className="font-serif text-2xl">Mock exams</h2>
          <Link href="/exams" className="text-sm font-semibold text-primary">
            View all exams
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {exams.map((exam) => (
            <Link
              key={exam.id}
              href={`/exams/${exam.id}`}
              className="rounded-3xl border border-line bg-elevated p-5 hover:border-primary"
            >
              <p className="text-sm text-ink-muted">Mock exam</p>
              <h3 className="mt-1 font-serif text-2xl">Exam {exam.id}</h3>
              <p className="mt-3 text-sm text-ink-muted">
                {exam.questionCount} questions · {exam.multiCount} multi-select
              </p>
            </Link>
          ))}
        </div>
      </section>

      <Disclaimer />
    </main>
  );
}
