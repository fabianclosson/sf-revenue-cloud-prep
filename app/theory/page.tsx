import type { Metadata } from "next";
import { TheoryArticle } from "@/components/TheoryArticle";
import { TheoryToc } from "@/components/TheoryToc";
import { publicUrl } from "@/lib/site";
import { extractToc, loadTheoryMarkdown } from "@/lib/theory";

export const metadata: Metadata = {
  title: "Study guide",
  description:
    "Complete English study guide for the Salesforce Certified Revenue Management Consultant exam, covering all seven Summer '25 domains and legacy CPQ traps.",
  alternates: { canonical: publicUrl("/theory") },
  openGraph: { url: publicUrl("/theory"), images: [publicUrl("/opengraph-image")] },
};

export default function TheoryPage() {
  const markdown = loadTheoryMarkdown();
  const toc = extractToc(markdown);

  return (
    <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <TheoryToc items={toc} />
      <div className="min-w-0 rounded-3xl border border-line bg-elevated px-5 py-6 sm:px-8">
        <TheoryArticle markdown={markdown} />
      </div>
    </main>
  );
}
