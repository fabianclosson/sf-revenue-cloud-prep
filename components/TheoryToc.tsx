"use client";

import { useState } from "react";
import type { TocItem } from "@/lib/theory";

export function TheoryToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const headings = items.filter((item) => item.level === 2);

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          className="w-full rounded-2xl border border-line bg-elevated px-4 py-3 text-left text-sm font-semibold"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
        >
          {open ? "Hide contents" : "Show contents"}
        </button>
        {open ? (
          <nav className="mt-3 rounded-2xl border border-line bg-elevated p-4" aria-label="Study guide contents">
            <TocList items={headings} onNavigate={() => setOpen(false)} />
          </nav>
        ) : null}
      </div>
      <nav
        className="sticky top-24 hidden max-h-[calc(100vh-8rem)] overflow-auto rounded-3xl border border-line bg-elevated p-4 lg:block"
        aria-label="Study guide contents"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Contents
        </p>
        <TocList items={headings} />
      </nav>
    </>
  );
}

function TocList({
  items,
  onNavigate,
}: {
  items: TocItem[];
  onNavigate?: () => void;
}) {
  return (
    <ol className="space-y-2 text-sm">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            onClick={onNavigate}
            className="block rounded-lg px-2 py-1 text-ink-muted hover:bg-muted hover:text-ink"
          >
            {item.text}
          </a>
        </li>
      ))}
    </ol>
  );
}
