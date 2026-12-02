import test from "node:test";
import assert from "node:assert/strict";
import {tokenize,cosineSimilarity,softmax,attentionWeights,causalMask,nextTokenProbabilities} from "../src/algorithms/nlp.js";
test("tokenizer lowercases and removes punctuation",()=>{assert.deepEqual(tokenize("Hello, WORLD!"),["hello","world"]);});
test("cosine similarity detects same direction",()=>{assert.ok(Math.abs(cosineSimilarity([1,2],[2,4])-1)<1e-12);});
test("softmax probabilities sum to one",()=>{const p=softmax([1,2,3]);assert.ok(Math.abs(p.reduce((a,b)=>a+b,0)-1)<1e-12);});
test("attention weights are normalized",()=>{const r=attentionWeights([1,0],[[1,0],[0,1]]);assert.ok(Math.abs(r.weights.reduce((a,b)=>a+b,0)-1)<1e-12);});
test("causal mask blocks future tokens",()=>{assert.deepEqual(causalMask(3),[[true,false,false],[true,true,false],[true,true,true]]);});
test("rejects invalid vectors and sequence lengths",()=>{assert.throws(()=>cosineSimilarity([0],[1]),/zero vector/);assert.throws(()=>causalMask(0),/length/);});
