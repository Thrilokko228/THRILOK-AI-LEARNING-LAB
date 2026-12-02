import test from "node:test";
import assert from "node:assert/strict";
import { tracks, allTopics } from "../src/data.js";
import { getLesson, lessonCoverage } from "../src/data/lessonBlueprint.js";

test("curriculum contains the expected 53 topics across six tracks", () => {
  assert.equal(tracks.length, 6);
  assert.equal(allTopics.length, 53);
  assert.equal(lessonCoverage.totalTopics, 53);
  assert.equal(lessonCoverage.dedicatedLessons, 53);
  assert.equal(lessonCoverage.detailedContentSeeds, 53);
});

test("every curriculum topic has the complete lesson section structure", () => {
  for (const topic of allTopics) {
    const lesson = getLesson(topic.name, topic.category);
    assert.equal(lesson.title, topic.name);
    assert.ok(lesson.definition.length > 20, topic.name);
    assert.ok(lesson.why.length > 10, topic.name);
    assert.ok(lesson.steps.length >= 3, topic.name);
    assert.ok(lesson.formula.length > 0, topic.name);
    assert.ok(lesson.symbols.length > 0, topic.name);
    assert.ok(lesson.example.length > 10, topic.name);
    assert.equal(lesson.quiz.options.length, 3, topic.name);
    assert.ok(lesson.interview.length > 10, topic.name);
  }
});

test("authored detailed seed lessons include topic-specific quiz explanations", () => {
  for (const name of ["Linear Regression", "Logistic Regression", "K-Means Clustering", "Gradient Descent", "Artificial Neural Networks", "Self-Attention"]) {
    const lesson = getLesson(name);
    assert.equal(lesson.status, "content-seed");
    assert.ok(lesson.quiz.explain.length > 20);
  }
});

test("every curriculum topic now has a topic-specific equation and worked example", () => {
  for (const topic of allTopics) {
    const lesson = getLesson(topic.name, topic.category);
    assert.notEqual(lesson.status, "outline", `Missing authored content for ${topic.name}`);
    assert.ok(lesson.formula.length > 12, `Missing equation for ${topic.name}`);
    assert.ok(lesson.example.length > 35, `Missing worked example for ${topic.name}`);
    assert.ok(!lesson.example.toLowerCase().includes("planned"), topic.name);
  }
});
