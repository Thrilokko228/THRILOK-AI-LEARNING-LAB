import test from "node:test";
import assert from "node:assert/strict";
import { sigmoid, predictProbability, classifyProbability, binaryLogLoss } from "../src/algorithms/logisticRegression.js";

test("sigmoid maps zero to one half and remains stable for extreme scores", () => {
  assert.equal(sigmoid(0), 0.5);
  assert.ok(sigmoid(1000) > 0.999);
  assert.ok(sigmoid(-1000) < 0.001);
});

test("predictProbability combines features, weights and bias", () => {
  const actual = predictProbability([2, 1], [1, -1], 0);
  assert.equal(actual, sigmoid(1));
});

test("predictProbability rejects mismatched feature and weight lengths", () => {
  assert.throws(() => predictProbability([1, 2], [1]), /same length/);
});

test("classification respects the configurable threshold", () => {
  assert.equal(classifyProbability(0.72, 0.6), 1);
  assert.equal(classifyProbability(0.72, 0.8), 0);
  assert.equal(classifyProbability(0.5, 0.5), 1);
  assert.throws(() => classifyProbability(1.2), /between 0 and 1/);
});

test("binary log loss is lower for confident correct predictions", () => {
  const good = binaryLogLoss([1, 0], [0.9, 0.1]);
  const poor = binaryLogLoss([1, 0], [0.2, 0.8]);
  assert.ok(good < poor);
  assert.ok(Number.isFinite(binaryLogLoss([1, 0], [1, 0])));
});
