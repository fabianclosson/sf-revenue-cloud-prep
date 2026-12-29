import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const markdown = readFileSync(new URL("../content/theory.md", import.meta.url), "utf8");

describe("theory content", () => {
  it("includes the admin guide structure, seven domains, and cheat sheet", () => {
    for (const heading of [
      "## How to use this guide",
      "## Community exam tips",
      "### Topics heavily tested",
      "### Sources",
      "### Exam guide: what changed since launch",
      "### Newer than Summer '25",
      "## Coverage checklist (official exam guide → section)",
      "## Domain 1:",
      "## Domain 2:",
      "## Domain 3:",
      "## Domain 4:",
      "## Domain 5:",
      "## Domain 6:",
      "## Domain 7:",
      "## Cheat sheet",
      "### You already know",
      "### What's new for you",
      "### Exam traps",
      "### Key decisions",
      "### Golden rules",
    ]) {
      assert.match(markdown, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
    assert.equal((markdown.match(/^### Exam traps$/gm) ?? []).length, 7);
    assert.equal((markdown.match(/^### Key decisions$/gm) ?? []).length, 7);
  });
});
