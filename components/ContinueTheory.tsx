"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LESSON_SLUGS } from "@/content/lessons";
import { lessonHref } from "@/lib/lessons";
import { loadTheoryProgress, resumeTarget } from "@/lib/theory-progress";

export function ContinueTheory() {
  const [href, setHref] = useState<string | null>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const target = resumeTarget(loadTheoryProgress(), LESSON_SLUGS);
      if (!target) return;
      setHref(lessonHref(target.slug, target.slide));
      setLabel("Continue where you left off");
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  if (!href || !label) return null;

  return (
    <Link
      href={href}
      className="rounded-full border border-line bg-elevated px-5 py-2.5 text-sm font-semibold hover:border-primary"
    >
      {label}
    </Link>
  );
}
