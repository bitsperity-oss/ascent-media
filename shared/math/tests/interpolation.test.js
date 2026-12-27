import test from "node:test";
import assert from "node:assert/strict";
import { interpolatePolynomial } from "../models/interpolation.js";
import { derivative } from "../models/derivative.js";

test("The horizontal tangent halfway between two equal values adds no quadratic condition",()=>{
  const ends=[{x:0,y:0},{x:8,y:0},{x:4,y:0,order:1}];
  const initial=interpolatePolynomial(2,ends);
  assert.equal(initial.kind,"family");assert.equal(initial.rank,2);
  assert.equal(initial.polynomial,null);
  const a=interpolatePolynomial(2,[...ends,{x:2,y:3}]);
  assert.equal(a.kind,"point");assert.equal(a.rank,3);
  assert.deepEqual(a.polynomial.coefficients.map(String),["0","2","-1/4"]);
  assert.ok(derivative(a.polynomial).exact(2).equals(1));
  assert.equal(interpolatePolynomial(2,[...ends,{x:2,y:3},{x:2,y:0,order:1}]).kind,"empty");
});

test("Actual degree, high derivatives and nonintegral abscissae are retained",()=>{
  const result=interpolatePolynomial(3,[{x:"1/2",y:"1/4"},{x:0,y:0},{x:0,y:0,order:1},{x:"1/2",y:2,order:2}]);
  assert.equal(result.polynomial.degree,2);
  assert.equal(result.polynomial.value(2),4);
  assert.equal(interpolatePolynomial(3,[{x:2,y:1,order:4}]).kind,"empty");
  assert.deepEqual(interpolatePolynomial(4,[{x:2,y:0,order:2}]).start[0].map(String),["48","12","2","0","0","0"]);
  assert.throws(()=>interpolatePolynomial(3,[{x:2,y:0,order:-1}]));
});
