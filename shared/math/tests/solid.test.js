import test from "node:test";
import assert from "node:assert/strict";
import { orbit } from "../view/solid.js";
import { distance } from "../models/plane.js";
test("camera zoom preserves its anchor while changing three projected directions",()=>{
  const target=[63,4,5],center=[120,225];
  for(const yaw of [-.4,0,.4])for(const scale of [2,17,100]){
    const c=orbit({target,center,yaw,scale,pitch:.7});
    assert.ok(distance(c.project(target),center)<1e-9);
    const v=c.project([63,4,6]);
    assert.ok(Math.abs(distance(v,center)-Math.cos(.7)*scale)<1e-8);
  }
});
