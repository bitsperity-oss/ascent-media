import assert from "node:assert/strict";
import test from "node:test";
import { schoolPolynomial } from "../models/polynomial.js";
import { accumulation } from "../models/primitive.js";
import { meanLevel } from "../models/mean-level.js";
test("Every intermediate level preserves signed area and the final height is the mean",()=>{
  for(const [term,x,y,mean] of [["x²",0,2,"4/3"],["x(3-x)",0,3,"3/2"],["x",-2,2,"0"],["-2",0,4,"-2"],["0",1,2,"0"]]){
    const f=schoolPolynomial(term),l=meanLevel(f,x,y);
    assert.equal(String(l.mean),mean);
    assert.deepEqual(l.at(0).coefficients,f.coefficients);
    assert.deepEqual(l.at(1).coefficients,[l.mean]);
    for(const t of [0,"1/7",.5,"7/8",1])assert.ok(accumulation(l.at(t)).over(x,y).equals(l.area));
    assert.throws(()=>l.at(1.1));
    assert.throws(()=>meanLevel(f,x,x));
  }
});
