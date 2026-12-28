import test from "node:test";
import assert from "node:assert/strict";
import { endBed } from "../models/end-bed.js";

test("Flächen zwischen ganzen und angeschnittenen Kästchen, verdeckte Seiten zählen nicht",()=>{
  for(const d of [2,4,6,8,10,20,36,50]){
    for(const dir of ["left","right","both"]){
      const b=endBed(8,d,dir),k=dir==="both"?2:1;
      assert.equal(b.cells.filter(c=>!c.cap).length,d*8);
      assert.ok(b.min<b.area&&b.area<b.max);
      assert.equal(b.straight,16+(2-k)*d);
      assert.ok(Math.abs((b.perimeter-b.straight)-Math.PI*d*k/2)<1e-10);
      assert.ok(Math.abs((b.area-d*8)-Math.PI*(d/2)**2*k/2)<1e-10);
      assert.ok(b.cells.every(c=>!c.full||c.hit));
    }
  }
  const b=endBed(6,4);
  assert.deepEqual([b.min,b.max],[26,32]);
  assert.equal(endBed(5,4).perimeter.toFixed(2),"20.28");
  assert.equal(endBed(5,6,"both").perimeter.toFixed(2),"28.85");
  for(const args of [[0,2],[6,3],[6,0],[6,4,"x"]])assert.throws(()=>endBed(...args),RangeError);
});
