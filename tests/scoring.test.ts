import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { isExactMatch, isQuestionCorrect, scoreExam } from "../lib/scoring";
import type { Question } from "../lib/types";

const questions = JSON.parse(
  readFileSync(new URL("../content/exams.json", import.meta.url), "utf8"),
) as Question[];

describe("exam data", () => {
  it("contains four exams of 60 original questions", () => {
    assert.equal(questions.length, 240);
    for (const examId of [1, 2, 3, 4]) {
      assert.equal(questions.filter((question) => question.exam === examId).length, 60);
    }
  });
});

describe("scoring", () => {
  it("scores all-correct answers as 100%", () => {
    for (const examId of [1, 2, 3, 4]) {
      const examQuestions = questions.filter((question) => question.exam === examId);
      const answers = Object.fromEntries(
        examQuestions.map((question) => [question.id, [...question.correct]]),
      );
      const result = scoreExam(examQuestions, answers);
      assert.equal(result.correctCount, 60);
      assert.equal(result.percent, 100);
      assert.equal(result.passed, true);
    }
  });

  it("requires the exact multi-select set", () => {
    const multi = questions.find((question) => question.multi === 2);
    assert.ok(multi);
    assert.equal(isQuestionCorrect(multi, multi.correct), true);
    assert.equal(isQuestionCorrect(multi, [multi.correct[0]]), false);
    assert.equal(
      isQuestionCorrect(multi, [...multi.correct, (multi.correct[0] + 1) % multi.options.length]),
      false,
    );
    assert.equal(isExactMatch([1, 0], [0, 1]), true);
    assert.equal(isExactMatch([0], [0, 1]), false);
  });

  it("fails a 37/60 attempt and passes 38/60", () => {
    const examQuestions = questions.filter((question) => question.exam === 1);
    const answers: Record<string, number[]> = {};
    examQuestions.forEach((question, index) => {
      answers[question.id] = index < 37 ? [...question.correct] : [];
    });
    const fail = scoreExam(examQuestions, answers);
    assert.equal(fail.correctCount, 37);
    assert.equal(fail.passed, false);

    answers[examQuestions[37].id] = [...examQuestions[37].correct];
    const pass = scoreExam(examQuestions, answers);
    assert.equal(pass.correctCount, 38);
    assert.equal(pass.passed, true);
  });
});
