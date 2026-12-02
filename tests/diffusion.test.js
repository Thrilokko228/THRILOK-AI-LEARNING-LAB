import test from "node:test";
import assert from "node:assert/strict";
import {alphaBarAt,diffuse,estimateClean} from "../src/algorithms/diffusion.js";
test("alpha bar starts at one and decreases",()=>{assert.equal(alphaBarAt(0),1);assert.ok(alphaBarAt(500)<1);assert.ok(alphaBarAt(1000)<alphaBarAt(500));});
test("forward process at zero returns clean input",()=>{assert.equal(diffuse(.7,-.3,0).value,.7);});
test("known noise reconstructs clean input",()=>{const r=diffuse(.8,-.4,500);assert.ok(Math.abs(estimateClean(r.value,-.4,500)-.8)<1e-10);});
test("rejects invalid timestep and values",()=>{assert.throws(()=>alphaBarAt(1001),/Timestep/);assert.throws(()=>diffuse(NaN,0,10),/finite/);});
