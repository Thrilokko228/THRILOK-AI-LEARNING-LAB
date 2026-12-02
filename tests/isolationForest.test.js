import test from "node:test";
import assert from "node:assert/strict";
import {isolationForest} from "../src/algorithms/isolationForest.js";
const X=[[0,0],[.1,0],[0,.1],[.1,.1],[5,5],[-5,5],[8,-8]];
test("returns one finite anomaly score per row",()=>{const r=isolationForest(X,{trees:30,sampleSize:7});assert.equal(r.scores.length,X.length);assert.ok(r.scores.every(s=>Number.isFinite(s)&&s>=0&&s<=1));});
test("deterministic for the same seed",()=>{const a=isolationForest(X,{trees:20,sampleSize:7,seed:9}),b=isolationForest(X,{trees:20,sampleSize:7,seed:9});assert.deepEqual(a.scores,b.scores);});
test("outliers score higher than central observations",()=>{const r=isolationForest(X,{trees:100,sampleSize:7,seed:42});assert.ok(r.scores[4]>r.scores[0]);assert.ok(r.scores[5]>r.scores[0]);});
test("rejects invalid input and settings",()=>{assert.throws(()=>isolationForest([[1,2]]),/at least two/);assert.throws(()=>isolationForest(X,{trees:0}),/Trees/);assert.throws(()=>isolationForest(X,{sampleSize:1}),/Sample size/);assert.throws(()=>isolationForest([[1,2],[2]],{}),/equal dimensions/);});
