import { test } from "node:test";
import assert from "node:assert/strict";
import { splitCube,squarePeak,face } from "../models/pyramids.js";
import { faceArea } from "../models/hinges.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9);
test("three cube pyramids partition each point by its greatest displacement from the apex",()=>{
  const parts=splitCube(3);
  near(parts.reduce((v,p)=>v+p.V,0),27);
  for(const [i,p] of parts.entries()){
    near(p.h,3);near(p.G,9);near(p.M,parts[0].M);
    for(const v of p.slice(.4).vertices)near([v[0],v[1],3-v[2]][i],1.2);
  }
  assert.throws(()=>face("",[[0,0,0],[2,0,0],[2,2,0],[0,2,1]]),RangeError);
});
test("shearing does not change any parallel area at the same height",()=>{
  for(const x of [0,2,8])for(const u of [0,.2,.5,.75,1]){
    const p=squarePeak(4,7,{x,y:-3});
    const section=p.slice(u);
    near(section.area,16*u*u);near(faceArea(section.vertices),section.area);
    near(section.center[0],x*(1-u));near(section.center[2],7*(1-u));
    near(p.V,16*7/3);
  }
});
