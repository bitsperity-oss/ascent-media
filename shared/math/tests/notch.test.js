import test from "node:test";
import assert from "node:assert/strict";
import { notch } from "../models/notch.js";
import { signedArea } from "../models/polygon.js";
test("Cutting a re-entrant corner into strips or triangles preserves oriented area",()=>{
  for(const [w,h,a,b] of [[9,6,4,3],[8,5,3,2],[5,4,.5,3.75]]){
    const bed=notch(w,h,a,b);
    assert.equal(signedArea(bed.boundary),bed.area);
    assert.equal(signedArea(bed.outside),a*b);
    for(const parts of [bed.rows,bed.columns,bed.triangles]){
      assert.ok(parts.every(q=>signedArea(q)>0));
      assert.equal(parts.reduce((s,q)=>s+signedArea(q),0),bed.area);
    }
  }
  assert.throws(()=>notch(4,2,1,2),RangeError);
});
