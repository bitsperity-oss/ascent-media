import test from "node:test";
import assert from "node:assert/strict";
import { newton } from "../models/newton.js";
import { schoolPolynomial } from "../models/polynomial.js";
import { fixed } from "../models/roots.js";
test("Every cubic step lands exactly on its own tangent intercept",()=>{
  const step=newton(schoolPolynomial("x³-5"));
  let v=step(2);
  assert.equal(String(v.next),"7/4");
  for(let i=0;i<3;i++){
    assert.ok(v.tangent(v.next).equals(0));assert.ok(v.tangent(v.x).equals(v.y));
    const q=step(v.next);
    assert.ok(q.residual.sub(v.residual).n<0n);
    v=q;
  }
  assert.equal(fixed(v.x,8),"1,70997643");
  assert.ok(v.residual.mul(200000).sub(1).n<0n);
  assert.ok(step(fixed(v.x,8)).residual.mul(200000).sub(1).n<0n);
  assert.equal(step(0).kind,"horizontal");assert.equal(step(0).next,undefined);
});
test("A double zero is already found. A nonzero slope alone does not ensure convergence",()=>{
  assert.equal(newton(schoolPolynomial("(x-1)^2"))(1).kind,"root");
  const cycle=newton(schoolPolynomial("x³-2x+2"));
  assert.ok(cycle(0).next.equals(1));assert.ok(cycle(1).next.equals(0));
});
