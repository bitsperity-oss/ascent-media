import assert from "node:assert/strict";
import test from "node:test";
import { crozier } from "../models/crozier.js";
test("Unrolling retains arc length and does not slide expanded stem segments",()=>{
  for(const sign of [-1,1]){
    const args=[186,sign*.15,sign*.35];
    const full=crozier(...args,1);
    for(const u of [0,.17,.5,.75,1]){
      const {points,joints}=crozier(...args,u);
      const length=joints.reduce((s,j,i)=>s+Math.hypot(j.x-points[i+1][0],j.y-points[i+1][1]),0);
      assert.ok(Math.abs(length-186)<1e-8);
      for(const [i,p] of joints.entries())if(p.u<=u)assert.deepEqual(p,full.joints[i]);
    }
  }
  assert.throws(()=>crozier(-1,0,0,.7));
});
