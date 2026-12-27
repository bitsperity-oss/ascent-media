import test from "node:test";
import assert from "node:assert/strict";
import { productOf } from "../core/product.js";
test("the amount and unit size matter independently of product order and notation",()=>{
  for(const s of ["(4 · 3/8)","(2+2)×(0,375)","3/8*4","(4*(3/8))"]) assert.ok(productOf(s,4,"3/8"));
  for(const s of ["1,5","1*1,5","2*3/4","4*0,325"]) assert.equal(productOf(s,4,"3/8"),false);
  assert.throws(()=>productOf("4*(3/0)",4,"3/8"),RangeError);
});
