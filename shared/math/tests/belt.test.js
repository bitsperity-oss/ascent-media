import test from "node:test";
import assert from "node:assert/strict";
import { openBelt } from "../models/belt.js";
const sub=(u,v)=>u.map((z,i)=>z-v[i]);
const norm=v=>Math.hypot(...v);

test("Open belt has tangent, unit speed joins for both sizes and directions",()=>{
  for(const [R,r] of [[5,2],[2,5],[4,4]]){
    const b=openBelt(0,0,10,R,r);
    for(const s of b.breaks){
      const h=1e-5,p=b.point(s),l=sub(p,b.point(s-h)),u=sub(b.point(s+h),p);
      assert.ok(Math.abs(norm(l)-h)<1e-9);
      assert.ok(norm(sub(l,u))<1e-9);
      assert.ok(norm(sub(p,b.point(s-b.length)))<1e-10);
    }
    const a=b.at(-2);
    assert.equal(a.first*R,a.travel);assert.equal(a.second*r,a.travel);
    assert.ok(Math.abs(norm(b.point(b.breaks[1]))-R)<1e-10);
  }
  assert.throws(()=>openBelt(0,0,3,4,4));
});
