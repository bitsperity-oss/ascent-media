import test from "node:test";
import assert from "node:assert/strict";
import { expGap } from "../models/exp-gap.js";
test("compare like vertical gaps, even below the precision of the two heights",()=>{
  assert.equal(expGap(0,2).error,0);
  assert.equal(expGap(-.1).error.toFixed(5),"0.00484");
  assert.equal(expGap(.1).error.toFixed(5),"0.00517");
  assert.equal(expGap(1e-18).f,expGap(1e-18).t);
  assert.equal(expGap(1e-18).error,1e-18*1e-18/2);
  for(const a of [-2,0,.4,1]){
    for(const h of [.0001,.01,.1,.25,.251,.5,1,2]){
      const left=expGap(-h,a),right=expGap(h,a);
      assert.ok(left.error>0&&left.error<right.error);
      for(const q of [left,right])assert.ok(Math.abs((q.f-q.t)-q.error)<1e-13);
    }
  }
  for(const n of [1e-200,NaN,Infinity,-Infinity,1000])assert.throws(()=>expGap(n),RangeError);
});
