import test from "node:test";
import assert from "node:assert/strict";
import { sphere,sphereThrough,parallelSlice } from "../models/sphere.js";
import { spacePlane } from "../models/space-plane.js";
import { triple,inner,difference,squared,rational } from "../models/triple.js";

test("A tangent plane is normal to the exact radius even when the length is irrational",()=>{
  for(const [M,P,R2] of [[[1,1,1],[3,2,3],9],[[1,4,0],[2,5,0],2],[[-1,0,2],[0,"1/4","3/4"],"21/8"]]){
    const S=sphereThrough(M,P);
    assert.ok(S.radius2.equals(rational(R2)));
    assert.ok(S.contains(P));
    const E=S.tangent(P),T=S.section(E);
    assert.equal(T.kind,"tangent");assert.deepEqual(T.center,triple(P));
    assert.deepEqual(E.n,difference(P,M));assert.ok(E.contains(P));
    assert.throws(()=>S.tangent(M));
    assert.ok(inner(E.n,difference(T.foot,M)).equals(squared(E.n)));
  }
  assert.deepEqual(sphere([1,1,1],3).tangent([3,2,3]).row.map(String),["2","1","2","14"]);
  for(const r of [0,-5])assert.throws(()=>sphere([1,0,0],r));
  assert.throws(()=>sphereThrough([0,0,0],[0,0,0]));
});
test("A scaled plane has the same section. Near a tangent, a decimal display cannot decide incidence",()=>{
  const S=sphere([1,0,-1],5);
  for(const row of [[0,0,1,2],[0,0,-7,-14],[0,0,"1/3","2/3"]]){
    const cut=S.section(spacePlane(row));
    assert.equal(cut.kind,"circle");assert.equal(cut.radius,4);
    assert.deepEqual(cut.center,triple([1,0,2]));
  }
  for(const [z,kind] of [["4-1/1000000000000000000","circle"],[4,"tangent"],["4+1/1000000000000000000","empty"],[-6,"tangent"],[-7,"empty"]]){
    const cut=S.section(spacePlane([0,0,1,z]));
    assert.equal(cut.kind,kind);
    if(kind==="empty")assert.equal(cut.center,undefined);
    else assert.ok(cut.radius2.add(cut.distance2).equals(25));
  }
});
test("Every moving rim point lies on both the level and the sphere, down to the last representable strip",()=>{
  for(const h of [-1,-.8,0,.7,1-Number.EPSILON,1]){
    const C=parallelSlice(1,h);
    assert.equal(C.kind,Math.abs(h)===1?"tangent":"circle");
    for(let i=0;i<60;i++){
      const p=C.point(i/7);assert.equal(p[2],h);
      assert.ok(Math.abs(Math.hypot(...p)-1)<1e-14);
    }
  }
  assert.equal(parallelSlice(1,1+Number.EPSILON).kind,"empty");
  assert.throws(()=>parallelSlice(0,0));
});
