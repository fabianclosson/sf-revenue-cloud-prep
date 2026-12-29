import type { Metadata } from "next";
import Link from "next/link";
import { TheoryArticle } from "@/components/TheoryArticle";
import { TheoryToc } from "@/components/TheoryToc";
import { publicUrl } from "@/lib/site";
import { extractToc, loadTheoryMarkdown } from "@/lib/theory";

export const metadata: Metadata = {
  title: "Full study guide",
  description:
    "Complete English study guide for the Salesforce Certified Revenue Management Consultant exam, covering all seven Summer '25 domains and legacy CPQ traps.",
  alternates: { canonical: publicUrl("/theory/reference") },
  openGraph: {
    url: publicUrl("/theory/reference"),
    images: [publicUrl("/opengraph-image")],
  },
};

export default function TheoryReferencePage() {
  const markdown = loadTheoryMarkdown();
  const toc = extractToc(markdown);

  return (
    <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <div className="lg:col-span-2 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/theory" className="text-sm font-semibold text-primary">
          Back to theory lessons
        </Link>
        <p className="text-sm text-ink-muted">Full reference. Use your browser print command for a paper copy.</p>
      </div>
      <div className="print:hidden">
        <TheoryToc items={toc} />
      </div>
      <div className="min-w-0 rounded-3xl border border-line bg-elevated px-5 py-6 sm:px-8 print:border-0 print:px-0">
        <TheoryArticle markdown={markdown} />
      </div>
    </main>
  );
}
