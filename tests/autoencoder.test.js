import test from "node:test";
import assert from "node:assert/strict";
import {encode,decode,autoencode} from "../src/algorithms/autoencoder.js";
test("encoder maps vector to one latent value",()=>{assert.equal(encode([2,3],[1,2]),8);});
test("decoder reconstructs output vector",()=>{assert.deepEqual(decode(2,[[1],[3]],[0,1]),[2,7]);});
test("autoencoder returns reconstruction and MSE",()=>{const r=autoencode([2,4],[1,0],[1,0]);assert.deepEqual(r.reconstruction,[2,0]);assert.equal(r.loss,8);});
test("rejects mismatched input weights",()=>{assert.throws(()=>encode([1,2],[1]),/equal-length/);});
