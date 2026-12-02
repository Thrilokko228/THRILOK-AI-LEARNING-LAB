import test from "node:test";
import assert from "node:assert/strict";
import {runRNN} from "../src/algorithms/rnn.js";
test("RNN returns one state per time step",()=>{const r=runRNN([.2,.8,-.3]);assert.equal(r.states.length,3);assert.equal(r.finalState,r.states[2].state);});
test("hidden state depends on prior state",()=>{const a=runRNN([.5],{initialState:0}),b=runRNN([.5],{initialState:.8});assert.notEqual(a.finalState,b.finalState);});
test("tanh state stays in bounded range",()=>{const r=runRNN([100,-100,100]);assert.ok(r.states.every(s=>s.state>=-1&&s.state<=1));});
test("rejects invalid sequence and weights",()=>{assert.throws(()=>runRNN([]),/non-empty/);assert.throws(()=>runRNN([1,NaN]),/finite/);});
