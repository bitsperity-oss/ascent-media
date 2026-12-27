import test from "node:test";
import assert from "node:assert/strict";
import { normal } from "../models/normal.js";
import { changeOfScale } from "../models/change-of-scale.js";
test("centering and a change of unit preserve the probability under a shrinking band",()=>{
  const X=normal(40,3);
  assert.throws(()=>changeOfScale(X,10,0),RangeError);
  const z=changeOfScale(X);
  assert.equal(z.Y.mean,0);
  assert.equal(z.Y.sd,1);
  assert.deepEqual([z.map(37),z.map(46)],[-1,2]);
  for(let i=0;i<=60;i++){
    const step=changeOfScale(X,40*i/60,1+2*i/60);
    const {lo,hi,mass}=step.interval(37,46);
    assert.ok(Math.abs(step.Y.between(lo,hi)-mass)<1e-14);
    for(const x of [37,38,40,43,46]){
      const y=step.map(x);
      assert.ok(Math.abs(step.height(y)-step.Y.height(y))<1e-14);
      assert.ok(Math.abs(x-step.back(y))<1e-14);
    }
  }
});
