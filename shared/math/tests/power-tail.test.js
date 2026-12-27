import test from "node:test";
import assert from "node:assert/strict";
import { powerTail,powerHorn } from "../models/power-tail.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<=2e-12*Math.abs(y),x+" ≠ "+y);
test("the logarithmic boundary is continuous in the exponent at finite cutoffs",()=>{
  for(const R of [1,1+1e-10,2,7,160]){
    near(powerTail(1).cut(R).area,Math.log(R));
    for(const delta of [-1e-13,1e-13])near(powerTail(1+delta).cut(R).area,Math.log(R));
    near(powerTail(0).cut(R).area,R-1);
  }
  assert.equal(powerTail(1).limit,Infinity);
  assert.throws(()=>powerTail(2).cut(Infinity),RangeError);
  assert.throws(()=>powerTail(0).cut(.8),RangeError);
});
test("a long reciprocal horn accounts for its tail even when the rounded partial sum equals the limit",()=>{
  for(const R of [2,3,10,1024,1e18]){
    const h=powerHorn(R);
    near(h.V,Math.PI*(1-1/R));near(h.rest,Math.PI/R);near(h.flat,Math.log(R));
    near(h.section(h.h).area,Math.PI/(R*R));
    assert.equal(h.level(1),h.h);assert.equal(h.level(0),0);
    for(const a of [0,1.3,4.7]){
      const z=h.level(.5);
      near(Math.hypot(...h.normal(z,a)),1);
      const [x,y,t]=h.point(z,a);
      near(Math.hypot(x,y),1/(t+1));
    }
  }
  for(const a of [-1,0,.25,.5,.5+1e-10,.75,1,1.8]){
    const h=powerHorn(19,a);
    assert.equal(Number.isFinite(h.limit),a>.5);
    if(a>.5)near(h.rest+h.V,Math.PI/(2*a-1));
  }
  const h=powerHorn(7,.5);
  near(h.V,Math.PI*Math.log(7));
  assert.throws(()=>h.section(7),RangeError);
});
