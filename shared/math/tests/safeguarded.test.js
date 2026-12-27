import { safeguarded } from "../models/safeguarded.js";
import { schoolPolynomial } from "../models/polynomial.js";
import assert from "node:assert/strict";
import test from "node:test";

test("Rejecting an outlying tangent and accepting an inner one both retain the change of sign",()=>{
  const f=schoolPolynomial("x³−2x+2");
  const a=safeguarded(f,-2,-1,-1);
  assert.equal(String(a.tangent.next),"-4");
  assert.equal(a.mode,"middle");
  assert.equal(String(a.test.x),"-3/2");
  assert.equal(String(a.test.y),"13/8");
  const b=safeguarded(f,a.after.a.x,a.after.b.x,a.test.x);
  assert.equal(b.mode,"tangent");
  assert.equal(String(b.test.x),"-35/19");
  assert.equal(String(b.test.y),"-3887/6859");
  assert.equal(String(b.after.width),"13/38");
  for(const s of [a,b]){
    assert.ok(s.after.a.y.n*s.after.b.y.n<0n);
    assert.ok(s.after.width.mul(4).sub(s.before.width.mul(3)).n<=0n);
  }
  assert.throws(()=>safeguarded(f,-2,-1,0));
});
test("A known root, a horizontal tangent and both edges of the middle half",()=>{
  const f=schoolPolynomial("x³−1");
  assert.equal(safeguarded(f,0,3,0).mode,"middle");
  assert.equal(safeguarded(f,0,3,1).mode,"known");
  assert.ok(safeguarded(f,0,1,0).after.root.x.equals(1));
  assert.ok(safeguarded(f,0,2,0).after.root.x.equals(1));
  for(const r of ["1/4","3/4"]){
    const s=safeguarded(schoolPolynomial("x-"+r),0,1,0);
    assert.equal(s.mode,"tangent");
    assert.equal(String(s.after.root.x),r);
  }
});
