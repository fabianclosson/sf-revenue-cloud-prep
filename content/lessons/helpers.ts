import type { LessonCheck, LessonSlide, SlideBlock } from "@/lib/lessons";

export function slide(
  id: string,
  title: string,
  takeaway: string,
  blocks: SlideBlock[],
): LessonSlide {
  return { id, title, takeaway, blocks };
}

export function p(text: string): SlideBlock {
  return { type: "p", text };
}

export function list(items: string[]): SlideBlock {
  return { type: "list", items };
}

export function table(headers: string[], rows: string[][]): SlideBlock {
  return { type: "table", headers, rows };
}

export function steps(items: string[]): SlideBlock {
  return { type: "steps", items };
}

export function callout(
  tone: "known" | "new" | "trap" | "decision" | "tip",
  title: string,
  textOrItems: string | string[],
): SlideBlock {
  return Array.isArray(textOrItems)
    ? { type: "callout", tone, title, items: textOrItems }
    : { type: "callout", tone, title, text: textOrItems };
}

export function check(
  id: string,
  stem: string,
  options: string[],
  correct: number[],
  explanation: string,
): LessonCheck {
  return { id, stem, options, correct, multi: correct.length, explanation };
}
