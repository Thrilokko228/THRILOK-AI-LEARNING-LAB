import test from "node:test";
import assert from "node:assert/strict";
import {classificationMetrics,buildAgentPlan,responsibleAIReview} from "../src/algorithms/appliedAI.js";
test("classification metrics compute precision recall and F1",()=>{const r=classificationMetrics([1,1,0,0],[1,0,1,0]);assert.equal(r.tp,1);assert.equal(r.fp,1);assert.equal(r.fn,1);assert.equal(r.tn,1);assert.equal(r.accuracy,.5);assert.equal(r.f1,.5);});
test("agent plan adds relevant steps and approval gate",()=>{const r=buildAgentPlan("Search and draft a report then send it");assert.ok(r.steps.includes("Search trusted information sources"));assert.equal(r.requiresApproval,true);});
test("responsible AI review reports missing checks",()=>{const r=responsibleAIReview({fairness:true,privacy:false,safety:true});assert.deepEqual(r.missing,["privacy"]);assert.equal(r.ready,false);});
test("rejects invalid evaluation labels",()=>{assert.throws(()=>classificationMetrics([1],[2]),/binary arrays/);});
