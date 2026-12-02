import test from "node:test";
import assert from "node:assert/strict";
import {tdTarget,policyDistribution,qLearning} from "../src/algorithms/reinforcementLearning.js";
test("TD target excludes future value for terminal state",()=>{assert.equal(tdTarget(1,.9,5,true),1);assert.equal(tdTarget(1,.9,5,false),5.5);});
test("policy distribution is normalized",()=>{const p=policyDistribution([1,0,-1]);assert.ok(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-12);});
test("Q-learning returns finite values and policy",()=>{const r=qLearning({episodes:100});assert.equal(r.q.length,5);assert.equal(r.policy.length,5);assert.ok(r.q.flat().every(Number.isFinite));});
test("Q-learning is deterministic for same seed",()=>{assert.deepEqual(qLearning({episodes:50}).q,qLearning({episodes:50}).q);});
test("rejects invalid hyperparameters",()=>{assert.throws(()=>qLearning({episodes:0}),/hyperparameters/);});
