import test from "node:test";
import assert from "node:assert/strict";
import {rankChunks,chunkText,buildRAGPrompt,estimateTokens,fineTuningSchedule} from "../src/algorithms/genai.js";
test("chunks text into fixed word groups",()=>{assert.deepEqual(chunkText("one two three four five",2),["one two","three four","five"]);});
test("rank chunks returns highest cosine scores first",()=>{const r=rankChunks([1,0],[{text:"same",vector:[1,0]},{text:"other",vector:[0,1]}],1);assert.equal(r[0].text,"same");});
test("RAG prompt contains context and query",()=>{const p=buildRAGPrompt("What is PCA?",["PCA reduces dimensions"]);assert.ok(p.includes("PCA reduces dimensions"));assert.ok(p.includes("What is PCA?"));});
test("token estimate and fine-tuning schedule",()=>{assert.equal(estimateTokens("one two three"),3);assert.equal(fineTuningSchedule({examples:64,epochs:2}).steps,4);});
test("rejects zero vectors and invalid schedules",()=>{assert.throws(()=>rankChunks([0,0],[{vector:[0,0]}]),/Zero vectors/);assert.throws(()=>fineTuningSchedule({examples:0}),/Invalid/);});
