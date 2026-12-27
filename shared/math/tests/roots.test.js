import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { power,sideBounds,containsRoot,heron,bisectRoot,fixed,certified } from "../models/roots.js";
test("separate geometric lengths from signed roots",()=>{
  assert.deepEqual(sideBounds(68),[8,9]);
  assert.deepEqual(sideBounds(64),[8,8]);
  assert.deepEqual(sideBounds(0),[0,0]);
  assert.deepEqual(sideBounds(64,3),[4,4]);
  assert.ok(power(Q.decimal("0,5"),3).equals(new Q(1,8)));
  assert.ok(power(-3,3).equals(-27));
  assert.equal(containsRoot(68,-9,-8),false);
  assert.throws(()=>sideBounds(-1));
});
test("successive bisections enclose the root and halve the width",()=>{
  const {lo,hi,rows}=bisectRoot(7,2,3,14);
  assert.ok(hi.sub(lo).equals(new Q(1,16384)));
  for(const [i,row] of rows.entries()){
    assert.ok(containsRoot(7,row.lo,row.hi));
    assert.ok(row.mid.sub(row.lo).equals(new Q(1,2**(i+1))));
  }
  const exact=bisectRoot(9,1,5,10);
  assert.ok(exact.lo.equals(3)&&exact.hi.equals(3));
  assert.throws(()=>bisectRoot(7,1,2,4));
});
test("Heron keeps the area, covers the root and certifies three places",()=>{
  for(const start of [2,3]){
    for(const {x,other,next,lo,hi} of heron(7,start,5)){
      assert.ok(x.mul(other).equals(7));
      assert.ok(containsRoot(7,lo,hi));
      assert.ok(power(next).sub(7).n>=0n);
    }
  }
  const [a,b,c]=heron(7,3,2);
  assert.ok(b.x.equals(new Q(8,3))&&c.x.equals(new Q(127,48)));
  assert.equal(certified(7,a.lo,a.hi),null);
  assert.equal(certified(7,c.lo,c.hi),"2,646");
  assert.equal(certified(7,Q.decimal("2,6457"),Q.decimal("2,6458")),"2,646");
  assert.equal(certified(7,Q.decimal("2,6458"),Q.decimal("2,6459")),null);
  assert.equal(certified(7,Q.decimal("2,6454"),Q.decimal("2,6459")),null);
  assert.equal(fixed(Q.decimal("2,6455"),3),"2,646");
  assert.equal(fixed(Q.decimal("3,9999"),2),"4,00");
  assert.throws(()=>heron(7,0,3));
});
