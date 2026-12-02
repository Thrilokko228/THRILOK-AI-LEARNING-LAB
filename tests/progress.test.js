import test from "node:test";
import assert from "node:assert/strict";
import { normalizeProgress, readProgress, toggleProgress, getProgressSummary } from "../src/utils/progress.js";

test("progress normalization removes duplicates and invalid values", () => {
  assert.deepEqual(normalizeProgress(["PCA", "PCA", "", null, "GPT"]), ["PCA", "GPT"]);
});

test("progress can be toggled without mutating the original array", () => {
  const original = ["PCA"];
  assert.deepEqual(toggleProgress(original, "GPT"), ["PCA", "GPT"]);
  assert.deepEqual(toggleProgress(original, "PCA"), []);
  assert.deepEqual(original, ["PCA"]);
});

test("progress summary safely handles empty and complete curricula", () => {
  assert.deepEqual(getProgressSummary([], 53), { completed: 0, total: 53, remaining: 53, percent: 0 });
  assert.deepEqual(getProgressSummary(["PCA", "GPT"], 2), { completed: 2, total: 2, remaining: 0, percent: 100 });
  assert.equal(getProgressSummary(["PCA"], 0).percent, 0);
});

test("progress reader tolerates missing, malformed and valid storage", () => {
  assert.deepEqual(readProgress({ getItem: () => null }), []);
  assert.deepEqual(readProgress({ getItem: () => "not-json" }), []);
  assert.deepEqual(readProgress({ getItem: () => '["PCA","GPT"]' }), ["PCA", "GPT"]);
  assert.deepEqual(readProgress({ getItem: () => { throw new Error("blocked"); } }), []);
});
