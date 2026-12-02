import test from "node:test";
import assert from "node:assert/strict";
import {lstmStep,runLSTM} from "../src/algorithms/lstm.js";
test("LSTM gates stay between zero and one",()=>{const r=lstmStep(.5);for(const k of ["forget","input","output"])assert.ok(r[k]>=0&&r[k]<=1);});
test("cell and hidden states are finite",()=>{const r=runLSTM([.2,.5,-.4,1]);assert.equal(r.states.length,4);assert.ok(Number.isFinite(r.hidden)&&Number.isFinite(r.cell));});
test("forget gate bias controls old memory retention",()=>{const low=lstmStep(0,{cell:1,biases:{forget:-4,input:-4,output:0,candidate:0}}),high=lstmStep(0,{cell:1,biases:{forget:4,input:-4,output:0,candidate:0}});assert.ok(high.cell>low.cell);});
test("rejects invalid sequences",()=>{assert.throws(()=>runLSTM([]),/non-empty/);assert.throws(()=>lstmStep(NaN),/finite/);});
