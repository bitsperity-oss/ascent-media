import test from "node:test";
import assert from "node:assert/strict";
import { schoolPolynomial } from "../models/polynomial.js";
import { nonIncreasingPair } from "../models/ordered-pair.js";

test("A failure of strict increase has a witness in at least one half, even with equal heights",()=>{
  const f=schoolPolynomial("x³−3x");
  let s=nonIncreasingPair(f.exact,-2,1);
  assert.equal(s.first,false);
  for(let i=0;i<90;i++){
    const t=s.next();
    assert.ok(t.left.x.sub(s.left.x).n>=0n&&s.right.x.sub(t.right.x).n>=0n);
    assert.ok(t.span.mul(2).equals(s.span));
    assert.ok(t.rise.n<=0n);
    s=t;
  }
  assert.ok(s.left.x.equals(schoolPolynomial("-1/2").exact(0)));
  const flat=nonIncreasingPair(()=>5,0,1);
  assert.ok(flat.next().rise.equals(0));
  assert.throws(()=>nonIncreasingPair(f.exact,0,2));
});
