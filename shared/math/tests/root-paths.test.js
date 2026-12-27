import { rootPaths } from "../models/root-paths.js";
import { rational } from "../models/triple.js";
import { containsRoot } from "../models/roots.js";
import assert from "node:assert/strict";
import test from "node:test";

test("Newton and Heron coincide for quadratic roots with the same positive start",()=>{
  for(const [area,left,right] of [[2,1,2],[5,1,3],[7,2,3],["1/4",0,1],[9,0,3],[4,1,5]]){
    const {rows}=rootPaths(area,left,right,5);
    assert.ok(rows[0].mid.equals(rows[0].step.x));
    for(const {step,mid,radius,lo,hi,h,i} of rows){
      assert.ok(step.kind==="root"?h.next.equals(step.x):step.next.equals(h.next));
      assert.ok(mid.sub(radius).equals(lo)&&mid.add(radius).equals(hi));
      assert.ok(containsRoot(rational(area),lo,hi));
      if(i)assert.ok(h.x.equals(rows[i-1].h.next));
    }
  }
});
test("A rounding claim needs matching rounded ends, not just a small residual",()=>{
  const {rows}=rootPaths(2,1,2,3);
  assert.deepEqual(rows.map(r=>String(r.h.x)),["3/2","17/12","577/408","665857/470832"]);
  assert.deepEqual(rows.map(r=>String(r.mid)),["3/2","5/4","11/8","23/16"]);
  assert.equal(rows[2].roundNewton(8),null);
  assert.equal(rows[3].roundNewton(11),"1,41421356237");
  assert.equal(rows[3].roundMid(1),null);
  assert.ok(rows[3].gap.mul(10n**12n).sub(4).n<0n);
  assert.throws(()=>rootPaths(2,-1,2,3));
  assert.throws(()=>rootPaths(2,1,1.3,1));
});
