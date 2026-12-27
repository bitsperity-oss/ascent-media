import { hill,trailProfile } from "../models/profile.js";
import assert from "node:assert/strict";
import test from "node:test";
test("arclength, horizontal projection and value on the profile remain distinct",()=>{
  const trail=hill();
  assert.ok(trail.span<400);
  let length=0;
  for(let i=1;i<=2000;i++){
    const [x,y]=trail.point(i/5),[u,v]=trail.point((i-1)/5);
    length+=Math.hypot(x-u,y-v);
    assert.ok(Math.abs(trail.distance(x)-i/5)<1e-8);
  }
  assert.ok(Math.abs(length-400)<.001);
  for(const s of [100,300])assert.ok(Math.abs(trail.height(s)-40)<1e-8);
  assert.equal(trail.height(200),80);
  assert.throws(()=>trail.point(-1));
  assert.throws(()=>trailProfile(200,x=>2*x,()=>2));
});
