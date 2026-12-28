import test from "node:test";
import assert from "node:assert/strict";
import { equalParts,recoverWhole } from "../models/equal-parts.js";
import { Fraction as Q } from "../core/numbers.js";

test("The denominator records the original partition including improper fractions",()=>{
  for(let d=1;d<=20;d++)for(let n=0;n<=2*d;n++){
    const q=equalParts(n,d,new Q(25,6)),fine=q.refine(3);
    assert.ok(q.at(d).equals(q.unit));
    assert.ok(q.at(1).equals(q.piece));
    assert.equal(q.full*d+q.left,n);
    assert.ok(q.left<d);
    assert.equal(fine.count,3*n);assert.equal(fine.parts,3*d);
    assert.ok(fine.total.equals(q.total));
    assert.ok(fine.at(3).equals(q.piece));
    if(n)assert.ok(recoverWhole(q.total,n,d).unit.equals(q.unit));
  }
  assert.ok(recoverWhole(18,3,5).unit.equals(30));
  assert.ok(equalParts(5,4,24).total.equals(30));
  assert.throws(()=>recoverWhole(8,0,4));
  assert.throws(()=>equalParts(3,0));
  assert.throws(()=>equalParts(-2,3));
  assert.throws(()=>equalParts(1,2).refine(0));
});
