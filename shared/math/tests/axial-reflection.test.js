import test from "node:test";
import assert from "node:assert/strict";
import { spaceLine } from "../models/space-line.js";
import { equal3,halfWay,squared } from "../models/triple.js";
import { axialReflection } from "../models/axial-reflection.js";

test("Reflecting a moving point or its line commutes, even at a raised water level",()=>{
  const g=spaceLine([0,2,5],[1,0,-1]);
  for(const z of [0,"3/2",7]){
    const mirror=axialReflection(2,z),h=mirror.line(g),hit=g.trace(2,z);
    assert.ok(equal3(h.u,[1,0,1])&&equal3(hit.point,h.point(hit.t)));
    assert.ok(squared(h.u).equals(squared(g.u)));
    for(const t of [0,1,"5/3",4,5]){
      const P=g.point(t),Q=h.point(t);
      assert.ok(equal3(mirror.point(P),Q)&&equal3(mirror.point(Q),P));
      assert.ok(halfWay(P,Q)[2].equals(hit.point[2]));
    }
  }
  assert.ok(equal3(axialReflection(0,2).point([1,0,7]),[3,0,7]));
  assert.throws(()=>axialReflection(3));
});
