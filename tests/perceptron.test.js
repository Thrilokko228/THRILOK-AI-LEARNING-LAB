import test from "node:test";
import assert from "node:assert/strict";
import {predict,step,trainPerceptron} from "../src/algorithms/perceptron.js";
test("step activation applies threshold at zero",()=>{assert.equal(step(-.1),0);assert.equal(step(0),1);assert.equal(step(2),1);});
test("perceptron predicts a weighted threshold",()=>{assert.equal(predict([1,1],-1.5,[1,1]),1);assert.equal(predict([1,1],-1.5,[0,1]),0);});
test("training learns the AND truth table",()=>{const r=trainPerceptron([[0,0],[0,1],[1,0],[1,1]],[0,0,0,1]);assert.deepEqual(r.predictions,[0,0,0,1]);});
test("rejects mismatched training data",()=>{assert.throws(()=>trainPerceptron([[0,1]],[0,1]),/equal non-zero/);assert.throws(()=>predict([1,2],0,[1]),/same non-zero/);});
