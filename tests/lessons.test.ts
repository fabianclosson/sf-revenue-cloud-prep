import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { LESSONS } from "../content/lessons";
import { DOMAINS } from "../lib/domains";
import { lessonSlideCount } from "../lib/lessons";
import {
  completionPercent,
  emptyProgress,
  markLessonComplete,
  recordSlide,
  resumeTarget,
} from "../lib/theory-progress";

describe("theory lessons", () => {
  it("covers the seven weighted domains plus start and cheat sheet", () => {
    const domainLessons = LESSONS.filter((lesson) => lesson.domain);
    assert.equal(domainLessons.length, 7);
    for (const domain of DOMAINS) {
      const lesson = domainLessons.find((item) => item.domain === domain.name);
      assert.ok(lesson, domain.name);
      assert.equal(lesson?.weight, domain.weight);
    }
    assert.ok(LESSONS.some((lesson) => lesson.slug === "start"));
    assert.ok(LESSONS.some((lesson) => lesson.slug === "cheat-sheet"));
    assert.deepEqual(
      LESSONS.map((lesson) => lesson.slug),
      ["start", "platform", "readiness", "catalog", "cpq", "contracts", "assets", "invoices", "cheat-sheet"],
    );
  });

  it("keeps each lesson short, with a takeaway and a quick check", () => {
    for (const lesson of LESSONS) {
      assert.ok(lesson.slides.length >= 5, lesson.slug);
      assert.ok(lesson.checks.length >= 1 && lesson.checks.length <= 2, lesson.slug);
      assert.equal(lessonSlideCount(lesson), lesson.slides.length + lesson.checks.length + 1);
      for (const slide of lesson.slides) {
        assert.ok(slide.title.length > 0);
        assert.ok(slide.takeaway.length > 0);
        assert.ok(slide.blocks.length > 0);
      }
      for (const check of lesson.checks) {
        assert.equal(check.correct.length, check.multi);
        assert.ok(check.options.length >= 3);
      }
    }
  });
});

describe("theory progress", () => {
  it("resumes the last slide and reports completion percent", () => {
    const slugs = LESSONS.map((lesson) => lesson.slug);
    let progress = emptyProgress();
    progress = recordSlide(progress, "cpq", 5);
    assert.deepEqual(resumeTarget(progress, slugs), { slug: "start", slide: 1 });
    progress = markLessonComplete(progress, "start", 3);
    assert.deepEqual(resumeTarget(progress, slugs), { slug: "platform", slide: 1 });
    progress = markLessonComplete(progress, "start", 4);
    progress = markLessonComplete(progress, "platform", 4);
    assert.equal(completionPercent(progress, slugs), Math.round((2 / slugs.length) * 100));
  });
});
