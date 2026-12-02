import test from "node:test";
import assert from "node:assert/strict";
import {polynomialFeatures,regularizeWeights,giniImpurity,entropy,knnPredict,naiveBayesPosterior,svmMargin,ensembleAverage,residuals} from "../src/algorithms/mlAdvanced.js";
test("polynomial features expand input powers",()=>{assert.deepEqual(polynomialFeatures(2,3),[2,4,8]);});
test("ridge shrinks and lasso can zero coefficients",()=>{assert.ok(Math.abs(regularizeWeights([2],1,"ridge")[0])<2);assert.equal(regularizeWeights([.3],.4,"lasso")[0],0);});
test("balanced binary node impurity",()=>{assert.equal(giniImpurity([5,5]),.5);assert.equal(entropy([5,5]),1);});
test("KNN predicts nearest majority",()=>{const r=knnPredict([[0,0],[1,0],[5,5]],["A","A","B"],[.2,0],2);assert.equal(r.prediction,"A");});
test("Naive Bayes posterior is a probability",()=>{const p=naiveBayesPosterior(.5,[.8,.7]);assert.ok(p>0&&p<1);});
test("SVM margin and ensemble utilities",()=>{assert.equal(svmMargin(1,2,-2).prediction,1);assert.equal(ensembleAverage([2,3,4]),3);assert.deepEqual(residuals([3,5],[2,4]),[1,1]);});
