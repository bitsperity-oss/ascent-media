import assert from "node:assert/strict";
import test from "node:test";
import { paired } from "../models/paired.js";

test("An upward overall association can hide two descending groups",()=>{
  const low=[[1,3],[2,2],[3,1]],high=low.map(([x,y])=>[x+4,y+4]);
  const all=paired([...low,...high]);
  assert.deepEqual([all.a,all.b,all.xx,all.yy,all.xy],[4,4,28,28,20]);
  assert.equal(all.r,5/7);
  assert.equal(paired(low).r,-1);
  assert.equal(paired(high).r,-1);
  assert.equal(paired([[1,4],[1,7]]).r,null);
  assert.equal(paired([[-1,1],[0,0],[1,1]]).r,0);
  assert.throws(()=>paired([]));assert.throws(()=>paired([[1,NaN]]));
});
test("An error is observed minus predicted and stays attached to its own record",()=>{
  const trial=paired([[1,1],[2,3],[3,3],[4,5]]);
  assert.deepEqual(trial.residuals(x=>x).map(o=>o.error),[0,1,0,1]);
  assert.deepEqual(trial.residuals(x=>x+.5).map(o=>o.error),[-.5,.5,-.5,.5]);
  assert.throws(()=>trial.residuals(()=>Infinity));
});
