import test from "node:test";
import assert from "node:assert/strict";
import { schoolPolynomial } from "../models/polynomial.js";
import { scaledPolynomial } from "../view/far-field.js";

test("Zooming out preserves signs and the end behaviour of both parities",()=>{
  for(const raw of ["4x²-x⁴","(x+1)²(x-3)³","-2x³+8x-1"]){
    const f=schoolPolynomial(raw);
    for(const R of [3,20,50]){
      const {value}=scaledPolynomial(f,R);
      for(const x of [-1,-.3,0,.7,1])assert.ok(Math.abs(value(x)-f.value(x*R)/R**f.degree)<1e-10);
    }
    const {value,dominant}=scaledPolynomial(f,1e130);
    assert.equal(value(1),dominant(1));assert.equal(value(-1),dominant(-1));
  }
});
