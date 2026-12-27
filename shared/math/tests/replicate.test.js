import test from "node:test";
import assert from "node:assert/strict";
import { replicatedMean } from "../models/replicate.js";
import { meanProcedure } from "../models/mean-interval.js";

test("Independent readings and copied readings use different covariance terms",()=>{
  for(const n of [1,4,16,64]){
    const independent=replicatedMean(Array.from({length:n},(_,i)=>i),2);
    const copies=replicatedMean(Array(n).fill(1),2);
    assert.equal(independent.se,meanProcedure(n,2).se);
    assert.equal(copies.se,2);
    assert.equal(copies.pairs,n*n);
    assert.equal(independent.pairs,n);
  }
  const a=replicatedMean([3,5,7,3],2);
  assert.equal(a.draws,3);
  assert.equal(a.covariance(0,3),4);assert.equal(a.covariance(1,2),0);
  assert.equal(a.pairs,6);assert.equal(a.variance,1.5);
  assert.throws(()=>a.covariance(0,4));assert.throws(()=>replicatedMean([],0));
});
