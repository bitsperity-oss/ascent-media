import test from "node:test";
import assert from "node:assert/strict";
import { smallerAngle,linePlaneAngle } from "../models/space-angles.js";
import { spaceLine } from "../models/space-line.js";
import { spacePlane } from "../models/space-plane.js";
import { inner,equal3,translate } from "../models/triple.js";

const O=[0,0,0];
test("Reversal and rescaling do not change smaller angles. Wedges use a consistent orientation",()=>{
  for(const a of [[1,1,0],[-1,-1,0]])for(const b of [[1,0,1],[-3,0,-3]]){
    const R=smallerAngle(a,b);
    assert.ok(R.cos2.mul(4).equals(1));
    assert.ok(inner(R.a,R.b).n>0n);
    assert.ok(Math.abs(R.angle-Math.PI/3)<1e-12);
    assert.equal(R.flip,R.full>Math.PI/2);
  }
  assert.throws(()=>smallerAngle(O,[0,1,0]));
});
test("The ray's orthogonal projection determines the complementary angle to the normal",()=>{
  for(const x of [1,-1])for(const y of [2,-3]){
    const E=spacePlane([x,0,x,3]),g=spaceLine(O,[y,y,0]);
    const q=linePlaneAngle(g,E);
    assert.ok(q.sin2.mul(4).equals(1));
    assert.ok(Math.abs(q.angle-Math.PI/6)<1e-12);
    assert.ok(Math.abs(q.complement-Math.PI/3)<1e-12);
    assert.ok(inner(q.orientedNormal,g.u).n>=0n);
    assert.ok(inner(q.along,E.n).equals(0)&&equal3(translate(q.along,q.across),g.u));
  }
  const E=spacePlane([0,0,1,2]),calc=u=>linePlaneAngle(spaceLine(O,u),E);
  assert.ok(calc([1,1,0]).parallel&&calc([1,2,0]).angle===0);
  assert.ok(calc([0,0,-4]).normal&&calc([0,0,1]).complement===0);
  assert.ok(calc([1,0,"1/1000000000000000000"]).angle>0);
});
