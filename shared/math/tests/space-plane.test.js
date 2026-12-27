import test from "node:test";
import assert from "node:assert/strict";
import { spacePlane,spannedPlane,throughPlane,meetLine,meetPlanes,cutPlane,footOnPlane } from "../models/space-plane.js";
import { equal3,inner,squared,difference,halfWay } from "../models/triple.js";
import { spaceLine } from "../models/space-line.js";

const O=[0,0,0],A=[2,0,0],B=[0,3,0],C=[0,0,6],E=spacePlane([3,2,1,6]);
test("An affine plane needs two independent directions. Coordinate traces include coincidence",()=>{
  assert.throws(()=>spacePlane([1,0,0]));
  assert.throws(()=>spacePlane([0,0,0,1]));
  assert.throws(()=>spannedPlane(A,B,O));
  assert.throws(()=>throughPlane(O,B,[0,4,0]));
  assert.equal(meetPlanes(E,throughPlane(C,B,A)).kind,"same");
  assert.equal(meetPlanes(E,spacePlane([-6,-4,-2,12])).kind,"parallel");
  assert.equal(cutPlane(spacePlane([0,0,4,0]),2).kind,"same");
  assert.equal(cutPlane(spacePlane([0,0,4,1]),2).kind,"parallel");
  for(const [i,Q] of [A,B,C].entries()){
    const trace=cutPlane(E,i);
    assert.equal(trace.kind,"line");
    for(const P of [A,B,C])assert.equal(trace.line.parameter(P)!==null,P!==Q);
    assert.ok(trace.line.point("29/3")[i].equals(0));
  }
});
test("A crossing, an entire line and a parallel path are distinct even below pixel precision",()=>{
  const E=spacePlane([1,1,1,4]),g=spaceLine([0,1,0],[1,0,2]);
  const R=meetLine(E,g);
  assert.ok(R.t.equals(1)&&equal3(R.point,[1,1,2]));
  const F=spacePlane([1,-1,0,2]),h=meetPlanes(E,F).line;
  assert.equal(meetLine(E,h).kind,"line");
  assert.ok(h.parameter([2,0,2])&&h.parameter([5,3,-4]));
  const q="1/1000000000000000000";
  assert.equal(meetLine(F,spaceLine([2,q,2],h.u)).kind,"parallel");
  assert.equal(meetLine(F,spaceLine(O,[q,0,0])).t.n,2000000000000000000n);
});
test("Feet and reflections are invariant under rescaling. Only the signed side changes",()=>{
  const F=spacePlane([-6,-4,-2,-12]);
  for(let i=-6;i<=6;i++){
    const P=[i,0,0],a=footOnPlane(P,E),b=footOnPlane(P,F);
    assert.ok(E.contains(a.foot)&&equal3(halfWay(P,a.image),a.foot));
    assert.ok(equal3(a.foot,b.foot)&&equal3(a.image,b.image));
    assert.ok(Math.abs(a.signedDistance+b.signedDistance)<1e-10);
    assert.ok(inner(difference(B,A),difference(a.foot,P)).equals(0));
    assert.ok(squared(difference(a.foot,P)).equals(a.distance2));
    assert.ok(equal3(footOnPlane(a.image,E).image,P));
  }
});
