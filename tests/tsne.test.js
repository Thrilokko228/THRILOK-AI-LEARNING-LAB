import test from "node:test";
import assert from "node:assert/strict";
import {tsne} from "../src/algorithms/tsne.js";
const X=[[0,0],[.1,0],[0,.1],[5,5],[5.1,5],[5,5.1]];
test("t-SNE returns a two-dimensional embedding",()=>{const r=tsne(X,{perplexity:2,iterations:50});assert.equal(r.embedding.length,X.length);assert.ok(r.embedding.every(p=>p.length===2&&p.every(Number.isFinite)));});
test("high-dimensional probabilities are symmetric and normalized",()=>{const P=tsne(X,{perplexity:2,iterations:5}).probabilities;let sum=0;for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){assert.ok(Math.abs(P[i][j]-P[j][i])<1e-12);sum+=P[i][j];}assert.ok(Math.abs(sum-1)<1e-10);});
test("embedding is centered",()=>{const Y=tsne(X,{perplexity:2,iterations:30}).embedding;for(let k=0;k<2;k++)assert.ok(Math.abs(Y.reduce((s,p)=>s+p[k],0))<1e-9);});
test("rejects invalid data and parameters",()=>{assert.throws(()=>tsne([[1,2],[2,3]]),/at least three/);assert.throws(()=>tsne(X,{perplexity:6}),/Perplexity/);assert.throws(()=>tsne(X,{iterations:0}),/Iterations/);assert.throws(()=>tsne([[1,2],[2],[3,4]]),/equal dimensions/);});
