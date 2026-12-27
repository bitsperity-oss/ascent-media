import { test } from "node:test";
import assert from "node:assert/strict";
import { chord } from "../models/chord.js";

test("the observed angle comes from the rays on either arc, never at the endpoints",()=>{
  for(const angle of [1,40,100,147,180])for(const start of [-49,0,90,246]){
    const c=chord([-100,76],138,angle,{start});
    assert.equal(c.at(-360).endpoint,"A");
    assert.equal(c.at(angle+360).endpoint,"B");
    assert.equal(c.at(angle).sight,undefined);
    for(const n of [angle/4,angle/2,angle*.9,angle+1,231,350]){
      const {sight,short}=c.at(n);
      assert.ok(Math.abs(sight-(short?180-angle/2:angle/2))<1e-8);
    }
  }
  assert.throws(()=>chord([0,0],10,0),RangeError);
});
