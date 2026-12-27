import test from "node:test";
import assert from "node:assert/strict";
import { rope } from "../models/rope.js";
import { distance } from "../models/plane.js";

test("Lifting the central knot preserves both lengths and keeps the end posts fixed",()=>{
  const r=rope(10,10.2);
  assert.ok(Math.abs(r.lift-Math.sqrt(1.01))<1e-12);
  for(let i=0;i<=32;i++){
    const h=i===32?r.lift:r.rest+(r.lift-r.rest)*i/32;
    const {at,taut}=r.pose(h);
    assert.equal(taut,i===32);
    assert.ok(distance(at(0),[-5,0])<1e-9);
    assert.ok(distance(at(1),[5,0])<1e-9);
    assert.ok(distance(at(.5),[0,h])<1e-9);
    for(let j=1;j<=512;j++){
      const segment=distance(at((j-1)/512),at(j/512));
      assert.ok(Math.abs(segment-10.2/512)<1e-7);
    }
  }
  assert.throws(()=>r.pose(r.lift+.01));
  assert.throws(()=>rope(10,9));
  assert.deepEqual(rope(10,10).pose(0).at(.25),[-2.5,0]);
});
