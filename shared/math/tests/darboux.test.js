import test from "node:test";
import assert from "node:assert/strict";
import { schoolPolynomial } from "../models/polynomial.js";
import { darboux,partition } from "../models/darboux.js";
test("Arbitrary cuts and interior extrema, even when both endpoints agree",()=>{
  const hill=schoolPolynomial("4x(1-x)");
  const one=darboux(hill,["1/2"],[0,1]);
  assert.ok(one.lower.total.equals(0)&&one.upper.total.equals(1));
  assert.equal(String(one.upper.cells[0].x),"1/2");
  const fine=darboux(hill,["1/2"],[0,.25,.5,1]);
  assert.equal(String(fine.lower.total),"3/16");
  assert.ok(fine.gap.sub(one.gap).n<0n);
  assert.throws(()=>darboux(hill,[],[0,1]));
});
test("Refinements enclose the integral. The hundredth partition is not strict",()=>{
  const square=schoolPolynomial("x²");
  for(const n of [1,2,4,10,100,101]){
    const s=darboux(square,[0],partition(0,1,n));
    assert.ok(s.lower.total.mul(3).sub(1).n<0n&&s.upper.total.mul(3).sub(1).n>0n);
    assert.ok(s.gap.mul(n).equals(1));
    assert.equal(s.gap.mul(100).sub(1).n<0n,n>100);
  }
  assert.equal(String(darboux(square,[0],partition(0,2,5)).gap),"8/5");
  assert.equal(String(darboux(schoolPolynomial("-2"),[],[0,1,3]).upper.total),"-6");
  assert.throws(()=>darboux(square,[0],[0,2,1]));
});
