"use client";

import { useState } from "react";
import type { TocItem } from "@/lib/theory";

type TocGroup = {
  heading: TocItem;
  children: TocItem[];
};

function groupToc(items: TocItem[]): TocGroup[] {
  const groups: TocGroup[] = [];
  for (const item of items) {
    if (item.level === 2) {
      groups.push({ heading: item, children: [] });
      continue;
    }
    groups.at(-1)?.children.push(item);
  }
  return groups;
}

export function TheoryToc({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState(false);
  const groups = groupToc(items);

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
            <TocList groups={groups} onNavigate={() => setOpen(false)} />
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
        <TocList groups={groups} />
      </nav>
    </>
  );
}

function TocList({
  groups,
  onNavigate,
}: {
  groups: TocGroup[];
  onNavigate?: () => void;
}) {
  return (
    <ol className="space-y-3 text-sm">
      {groups.map((group) => (
        <li key={group.heading.id}>
          <a
            href={`#${group.heading.id}`}
            onClick={onNavigate}
            className="block rounded-lg px-2 py-1 font-medium text-ink hover:bg-muted"
          >
            {group.heading.text}
          </a>
          {group.children.length > 0 ? (
            <ol className="mt-1 space-y-1 border-l border-line pl-3">
              {group.children.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={onNavigate}
                    className="block rounded-lg px-2 py-0.5 text-ink-muted hover:bg-muted hover:text-ink"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
            </ol>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
