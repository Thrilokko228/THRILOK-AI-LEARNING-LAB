import test from "node:test";
import assert from "node:assert/strict";
import {convolve2D,kernels} from "../src/algorithms/convolution.js";
test("3x3 average kernel preserves a constant patch value",()=>{const out=convolve2D([[1,1,1],[1,1,1],[1,1,1]],kernels.blur);assert.ok(Math.abs(out[0][0]-1)<1e-12);});
test("edge kernel detects a binary square boundary",()=>{const out=convolve2D([[0,0,0,0,0],[0,1,1,1,0],[0,1,1,1,0],[0,1,1,1,0],[0,0,0,0,0]],kernels.edge);assert.ok(out.flat().some(v=>v!==0));});
test("stride changes output dimensions",()=>{const x=Array.from({length:7},()=>Array(7).fill(1));assert.equal(convolve2D(x,kernels.blur,{stride:1}).length,5);assert.equal(convolve2D(x,kernels.blur,{stride:2}).length,3);});
test("rejects invalid matrices and strides",()=>{assert.throws(()=>convolve2D([[1,2],[3]],[[1]]),/rectangular/);assert.throws(()=>convolve2D([[1]],[[1]],{stride:0}),/Stride/);});
