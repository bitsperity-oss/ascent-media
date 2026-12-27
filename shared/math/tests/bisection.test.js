import { bisection } from "../models/bisection.js";
import { schoolPolynomial } from "../models/polynomial.js";
import test from "node:test";
import assert from "node:assert/strict";

test("Exact sign enclosure, decreasing rules, hits and absent midpoints",()=>{
  const f=schoolPolynomial("x³+x−1");
  let s=bisection(f.exact,.6,.7);
  for(let n=0;n<45;n++){
    assert.ok(s.a.y.n<0n&&s.b.y.n>0n);
    assert.ok(s.width.mul(10n*2n**BigInt(n)).equals(1));
    s=s.halve().next;
  }
  const h=bisection(x=>x.mul(-1).add(3),0,4).halve().next;
  assert.equal(String(h.a.x),"2");
  assert.ok(h.halve().next.root.x.equals(3));
  assert.ok(bisection(x=>x,0,1).halve().next.width.equals(0));
  assert.throws(()=>bisection(x=>x,1,2));
  assert.throws(()=>bisection(x=>x,1,-1));
  assert.throws(()=>bisection(x=>x.div(x.mul(x)),-1,1).halve());
});
