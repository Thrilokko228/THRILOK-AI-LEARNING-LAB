import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { allTopics } from "../src/data.js";
import { pythonLessonExamples } from "../src/data/pythonLessonExamples.js";

test("every curriculum topic has its own runnable Python demonstration and expected output", () => {
  assert.equal(Object.keys(pythonLessonExamples).length, 53);
  for (const topic of allTopics) {
    const example = pythonLessonExamples[topic.name];
    assert.ok(example, `Missing Python example: ${topic.name}`);
    assert.ok(example.code.includes("print("), `No visible output in ${topic.name}`);
    assert.ok(example.output.length > 0, `Missing expected output: ${topic.name}`);
    assert.ok(example.note.length > 20, `Missing explanation: ${topic.name}`);
  }
});

test("all 53 Python demonstrations execute and match their documented output", () => {
  const python = process.platform === "win32" ? "python" : "python3";
  for (const topic of allTopics) {
    const example = pythonLessonExamples[topic.name];
    const result = spawnSync(python, ["-c", example.code], {
      encoding: "utf8",
      timeout: 5000,
    });
    assert.equal(result.error, undefined, `${topic.name}: ${result.error?.message}`);
    assert.equal(result.status, 0, `${topic.name}: ${result.stderr}`);
    assert.equal(result.stdout.trim(), example.output.trim(), topic.name);
  }
});
