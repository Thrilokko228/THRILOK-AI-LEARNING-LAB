import test from "node:test";
import assert from "node:assert/strict";
import { agglomerativeClustering, clusterDistance, clustersAfterMerges } from "../src/algorithms/hierarchicalClustering.js";
const points=[[0,0],[1,0],[5,0],[6,0]];
test("single linkage merges nearest singleton pair first",()=>{
 const r=agglomerativeClustering(points,"single");
 assert.equal(r.merges.length,3);
 assert.deepEqual(r.merges[0].left,[0]);
 assert.deepEqual(r.merges[0].right,[1]);
 assert.equal(r.merges[0].distance,1);
});
test("linkage methods calculate different cluster distances",()=>{
 assert.equal(clusterDistance([0,1],[2,3],points,"single"),4);
 assert.equal(clusterDistance([0,1],[2,3],points,"complete"),6);
 assert.equal(clusterDistance([0,1],[2,3],points,"average"),5);
});
test("cluster snapshot reduces count after each merge",()=>{
 const r=agglomerativeClustering(points);
 assert.equal(clustersAfterMerges(4,r.merges,2).length,2);
});
test("rejects invalid inputs and linkage",()=>{
 assert.throws(()=>agglomerativeClustering([[1]],"ward"),/Linkage/);
 assert.throws(()=>agglomerativeClustering([[1]]),/at least two/);
});
