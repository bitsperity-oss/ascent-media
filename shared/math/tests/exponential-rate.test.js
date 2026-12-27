import test from "node:test";
import assert from "node:assert/strict";
import { exponentialRate,smallStepBounds } from "../models/exponential-rate.js";

test("At short steps a chord stays meaningful even if both displayed endpoints coincide",()=>{
  for(const b of [1/2,1,2,Math.E,5]){
    const f=exponentialRate(b);
    for(const x of [-2,0,1.5]){
      assert.equal(f.chord(x,0),undefined);
      for(const h of [-1e-20,1e-20,-.5,.75]){
        const sec=f.chord(x,h);
        assert.ok(Math.abs(sec.slope-f.chord(0,h).slope*f.value(x))<1e-13);
        if(Math.abs(h)<1e-19)assert.ok(Math.abs(sec.slope-f.slope(x))<1e-13);
      }
      if(b!==1)assert.ok(Math.abs(f.inverseSlope(f.value(x))*f.slope(x)-1)<1e-13);
    }
    assert.throws(()=>f.inverseSlope(0));
  }
  assert.throws(()=>exponentialRate(-1));assert.throws(()=>exponentialRate(1).inverseSlope(1));
});
test("The squeeze traps the entire positive step, reflected slopes approach from below",()=>{
  const f=exponentialRate(Math.E);
  for(const n of [2,3,7,10,100,1000,1e6]){
    const {left,right,lower,upper}=smallStepBounds(n);
    for(const h of [left,(left+right)/2,right]){
      const q=f.chord(0,h).slope,negative=f.chord(0,-h).slope;
      assert.ok(lower<q&&q<upper);
      assert.ok(Math.abs(negative-q/f.value(h))<1e-13);
      assert.ok(negative<1&&q>1);
    }
  }
  assert.throws(()=>smallStepBounds(1));
});
