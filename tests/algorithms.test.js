import test from "node:test";
import assert from "node:assert/strict";
import { meanSquaredError, gradientStep, predictLinear } from "../src/algorithms/linearRegression.js";
import { kMeans } from "../src/algorithms/kmeans.js";
import { accuracy, confusionMatrix } from "../src/algorithms/metrics.js";

test("linear regression predicts using slope and intercept", () => {
  assert.equal(predictLinear(3, 2, 1), 7);
});

test("one gradient step reduces loss on a simple dataset", () => {
  const points = [{x:1,y:2},{x:2,y:4},{x:3,y:6}];
  const before = meanSquaredError(points, 0, 0);
  const next = gradientStep(points, 0, 0, 0.05);
  const after = meanSquaredError(points, next.slope, next.intercept);
  assert.ok(after < before, `expected loss to decrease: ${before} -> ${after}`);
});

test("K-Means returns one label per point and requested centroids", () => {
  const points = [[1,1],[1,2],[8,8],[9,8]];
  const result = kMeans(points, 2, 50);
  assert.equal(result.labels.length, points.length);
  assert.equal(result.centroids.length, 2);
  assert.ok(result.labels.every(label => label === 0 || label === 1));
});

test("accuracy and confusion matrix calculate classification results", () => {
  assert.equal(accuracy(["a","b","a"], ["a","b","b"]), 2/3);
  const result = confusionMatrix(["cat","dog"], ["cat","cat"], ["cat","dog"]);
  assert.deepEqual(result.matrix, [[1,0],[1,0]]);
});


test("gradient step exposes correct MSE gradients for a hand-worked example", () => {
  const points = [{x:1,y:2},{x:2,y:3},{x:3,y:5}];
  const next = gradientStep(points, 1, 0, 0.1);
  assert.ok(Math.abs(next.slopeGradient - (-6)) < 1e-12);
  assert.ok(Math.abs(next.interceptGradient - (-8 / 3)) < 1e-12);
  assert.ok(Math.abs(next.slope - 1.6) < 1e-12);
  assert.ok(Math.abs(next.intercept - (8 / 30)) < 1e-12);
});

import { assignClusters, updateCentroids } from "../src/algorithms/kmeans.js";

test("K-Means assignment selects the nearest centroid", () => {
  const points = [[1, 2], [9, 8], [2, 3]];
  const centroids = [[1, 1], [8, 8]];
  assert.deepEqual(assignClusters(points, centroids), [0, 1, 0]);
});

test("K-Means update moves centroids to the arithmetic mean", () => {
  const points = [[1, 2], [3, 4], [8, 8]];
  const labels = [0, 0, 1];
  const centroids = [[0, 0], [9, 9]];
  assert.deepEqual(updateCentroids(points, labels, centroids), [[2, 3], [8, 8]]);
});

test("K-Means update keeps the previous centroid for an empty cluster", () => {
  const points = [[1, 2], [2, 3]];
  const labels = [0, 0];
  const centroids = [[0, 0], [7, 7]];
  assert.deepEqual(updateCentroids(points, labels, centroids), [[1.5, 2.5], [7, 7]]);
});
