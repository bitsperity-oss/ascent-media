import test from "node:test";
import assert from "node:assert/strict";
import { orientedView } from "../models/oriented-view.js";
import { spacePlane } from "../models/space-plane.js";
import { planeFoot } from "../view/plane-foot.js";
import { distance } from "../models/plane.js";

test("Looking along a slope changes the frame, never the foot, height or reflection",()=>{
  const E=spacePlane([2,-1,2,6]),T=planeFoot(E,[3,1,2]);
  const c=orientedView(T.F,T,{pitch:.3,yaw:.7,unit:100});
  assert.ok(distance(c.local(T.P),[0,0,1])<1e-9);
  assert.ok(distance(c.local(T.R),[0,0,-1])<1e-9);
  assert.ok(distance(c.world([-2,3,0]),T.pointAt(-2,3))<1e-9);
  assert.ok(distance(c.world(c.local(T.R)),T.R)<1e-9);
  assert.ok(Math.abs(c.project(T.P)[0]-c.project(T.F)[0])<1e-9);
  assert.ok(c.depth(T.P)>c.depth(T.F));
  assert.throws(()=>orientedView(T.F,{u:T.v,v:T.u,n:T.n}));
});
