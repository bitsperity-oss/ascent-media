import assert from "node:assert/strict";
import test from "node:test";
import { anglesOf,convex,fan,quadrilateral,regular,signedArea } from "../models/polygon.js";
test("quadrilateral is drawn with all four stated angles",()=>{
  const q=quadrilateral([130,323],[601,323],124,[80,90,110]);
  assert.deepEqual(anglesOf(q).map(Math.round),[80,90,110,80]);
  const s=regular([0,0],10,5);
  assert.ok(!convex([0,2,4,1,3].map(i=>s[i])));
  assert.throws(()=>fan([[0,0],[4,0],[1,1],[0,4]]));
});
test("a fan from any vertex accounts for every angle and the whole oriented area",()=>{
  for(let n=3;n<=14;n++){
    const v=regular([124,232],132,n);
    for(let i=0;i<n;i++){
      const tris=fan(v,i);
      assert.equal(tris.length,n-2);
      assert.ok(Math.abs(tris.reduce((a,t)=>a+signedArea(t),0)-signedArea(v))<1e-8);
      assert.ok(Math.abs(anglesOf(v).reduce((a,b)=>a+b)-(n-2)*180)<1e-8);
    }
  }
});
