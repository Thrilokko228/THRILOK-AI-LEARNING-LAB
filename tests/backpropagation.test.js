import test from "node:test";
import assert from "node:assert/strict";
import {forward,trainXOR} from "../src/algorithms/backpropagation.js";
test("forward pass returns bounded sigmoid activations",()=>{const p={w1:[[1,1],[1,-1]],b1:[0,0],w2:[1,-1],b2:0};const r=forward([1,0],p);assert.equal(r.hidden.length,2);assert.ok(r.output>0&&r.output<1);});
test("backpropagation learns XOR",()=>{const r=trainXOR(10000,.5);assert.ok(r.predictions[0]<.2);assert.ok(r.predictions[1]>.8);assert.ok(r.predictions[2]>.8);assert.ok(r.predictions[3]<.2);});
test("loss decreases during training",()=>{const r=trainXOR(5000,.5);assert.ok(r.loss<.05);});
test("rejects invalid training settings",()=>{assert.throws(()=>trainXOR(0),/Epochs/);assert.throws(()=>trainXOR(10,0),/Learning rate/);});
