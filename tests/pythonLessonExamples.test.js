import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { allTopics } from "../src/data.js";
import { pythonLessonExamples } from "../src/data/pythonLessonExamples.js";

const python = process.platform === "win32" ? "python" : "python3";

test("all 53 topic Python demonstrations execute and match their expected output", () => {
  const topicNames = allTopics.map((topic) => topic.name);
  assert.equal(Object.keys(pythonLessonExamples).length, 53);
  assert.deepEqual(
    Object.keys(pythonLessonExamples).sort(),
    [...topicNames].sort(),
    "Every curriculum topic must have exactly one Python demonstration."
  );

  for (const topic of allTopics) {
    const example = pythonLessonExamples[topic.name];
    assert.ok(example.code.trim().length > 0, topic.name + ": missing code");
    assert.ok(example.output.trim().length > 0, topic.name + ": missing expected output");

    const result = spawnSync(python, ["-c", example.code], {
      encoding: "utf8",
      timeout: 10000,
      maxBuffer: 1024 * 1024
    });

    assert.equal(result.error, undefined, topic.name + ": Python could not start");
    assert.equal(result.status, 0, topic.name + ": " + (result.stderr || "Python exited unsuccessfully"));
    assert.equal(
      result.stdout.trimEnd(),
      example.output.trimEnd(),
      topic.name + ": actual output differs from the documented expected output"
    );
  }
});
