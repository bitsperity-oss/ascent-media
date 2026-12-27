import { test } from "node:test";
import assert from "node:assert/strict";
import { lensArea,circleAreas,regions } from "../models/overlap.js";

test("the lens represents the same mass as the intersection",()=>{
  for(const [a,b,t] of [[9,8,3],[1,1,1],[4,9,4],[12,3,0],[.6,.5,.4],[0,9,0]]){
    const {r,s,d}=circleAreas(a,b,t);
    assert.ok(Math.abs(lensArea(r,s,d)-t)<1e-9);
    assert.ok(Math.abs(Math.PI*r*r-a)<1e-9&&Math.abs(Math.PI*s*s-b)<1e-9);
  }
  const {left,right,union,neither}=regions(20,9,8,3);
  assert.deepEqual([left,right,union,neither],[6,5,14,6]);
  assert.throws(()=>regions(13,9,8,3));
  assert.throws(()=>circleAreas(2,1,2));
});
