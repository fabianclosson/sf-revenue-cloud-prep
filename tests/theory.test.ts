import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const markdown = readFileSync(new URL("../content/theory.md", import.meta.url), "utf8");

describe("theory content", () => {
  it("includes all seven domains, trap callouts, and the cheat sheet", () => {
    for (const heading of [
      "## Domain 1:",
      "## Domain 2:",
      "## Domain 3:",
      "## Domain 4:",
      "## Domain 5:",
      "## Domain 6:",
      "## Domain 7:",
      "## Quick-Reference Cheat Sheet",
    ]) {
      assert.match(markdown, new RegExp(heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
    }
    assert.equal((markdown.match(/Legacy CPQ \(SBQQ/g) ?? []).length >= 7, true);
  });
});
