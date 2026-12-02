import test from "node:test";
import assert from "node:assert/strict";
import {activate,derivative} from "../src/algorithms/activations.js";
test("sigmoid and derivative at zero",()=>{assert.equal(activate("sigmoid",0),.5);assert.equal(derivative("sigmoid",0),.25);});
test("tanh and derivative at zero",()=>{assert.equal(activate("tanh",0),0);assert.equal(derivative("tanh",0),1);});
test("ReLU and leaky ReLU handle negative inputs",()=>{assert.equal(activate("relu",-2),0);assert.equal(activate("leaky-relu",-2),-.02);});
test("softplus is finite for extreme inputs",()=>{assert.ok(Number.isFinite(activate("softplus",1000)));assert.ok(Number.isFinite(activate("softplus",-1000)));});
test("rejects unknown functions and non-finite values",()=>{assert.throws(()=>activate("unknown",1),/Unknown/);assert.throws(()=>derivative("relu",Infinity),/finite/);});
