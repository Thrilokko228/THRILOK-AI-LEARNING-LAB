import test from "node:test";
import assert from "node:assert/strict";
import {ganMetrics} from "../src/algorithms/gan.js";
test("GAN metrics return probabilities and finite losses",()=>{const r=ganMetrics();assert.ok(r.realScore>0&&r.realScore<1);assert.ok(r.fakeScore>0&&r.fakeScore<1);assert.ok(Number.isFinite(r.generatorLoss)&&Number.isFinite(r.discriminatorLoss));});
test("generator loss decreases when fake is scored as more real",()=>{const low=ganMetrics({fake:-2,weight:2}).generatorLoss,high=ganMetrics({fake:2,weight:2}).generatorLoss;assert.ok(high<low);});
test("rejects non-finite values",()=>{assert.throws(()=>ganMetrics({fake:NaN}),/finite/);});
