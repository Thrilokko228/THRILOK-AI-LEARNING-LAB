import test from "node:test";
import assert from "node:assert/strict";
import {reparameterize,klDivergence,vaeSample} from "../src/algorithms/vae.js";
test("reparameterization computes sigma and latent sample",()=>{const r=reparameterize(0,0,2);assert.equal(r.sigma,1);assert.equal(r.z,2);});
test("KL divergence is zero for standard normal",()=>{assert.equal(klDivergence(0,0),0);});
test("KL divergence is non-negative",()=>{assert.ok(klDivergence(1,.5)>=0);});
test("sample returns all VAE terms",()=>{const r=vaeSample(.5,-.5,1);assert.ok(Number.isFinite(r.z)&&Number.isFinite(r.kl));});
