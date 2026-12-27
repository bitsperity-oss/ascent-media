import assert from "node:assert/strict";
import test from "node:test";
import { dilation,sideLengths,shadow } from "../models/similarity.js";
test("Signed dilation respects every centre and scales lengths by absolute magnitude",()=>{
  const tri=[[2,0],[0,4],[2,4]];
  for(const z of [[0,0],[7,4],[-1,-3]])for(const k of [-.5,2,-1]){
    const f=dilation(z,k);
    assert.deepEqual(f(z),z);
    const image=tri.map(f);
    assert.deepEqual(image.map(dilation(z,1/k)),tri);
    assert.deepEqual(sideLengths(image),sideLengths(tri).map(x=>x*Math.abs(k)));
  }
  assert.throws(()=>dilation([0,0],0),RangeError);
  assert.deepEqual(tri.map(dilation([0,0],-.5)),[[-1,0],[0,-2],[-1,-2]]);
});
test("Same sun and level ground give a uniform scale for the two shadow triangles",()=>{
  const a=shadow([95,326],44,176/3),b=shadow([322,326],264,352);
  sideLengths(a).forEach((x,i)=>assert.ok(Math.abs(x*6-sideLengths(b)[i])<1e-10));
  assert.throws(()=>shadow([1,1],-1,2),RangeError);
});
