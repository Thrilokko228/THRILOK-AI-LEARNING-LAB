import test from "node:test";
import assert from "node:assert/strict";
import {gruStep,runGRU} from "../src/algorithms/gru.js";
test("GRU gates remain between zero and one",()=>{const r=gruStep(.5);assert.ok(r.update>=0&&r.update<=1);assert.ok(r.reset>=0&&r.reset<=1);});
test("GRU sequence returns finite hidden states",()=>{const r=runGRU([.2,.5,-.4,1]);assert.equal(r.states.length,4);assert.ok(Number.isFinite(r.hidden));});
test("update gate blends old and candidate state",()=>{const r=gruStep(0,{hidden:.8,updateWeight:0,resetWeight:0,candidateWeight:0,hiddenCandidateWeight:0,bias:0});assert.ok(Math.abs(r.hidden-.4)<1e-12);});
test("rejects invalid sequences",()=>{assert.throws(()=>runGRU([]),/non-empty/);assert.throws(()=>gruStep(NaN),/finite/);});
