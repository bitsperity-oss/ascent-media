import test from "node:test";
import assert from "node:assert/strict";
import { radicalPath } from "../view/radical.js";
import { plane } from "../models/plane.js";

test("the full root curve, its reflection and clipped sections follow the same equation",()=>{
  for(const x0 of [-9,-6,-2,0,2])for(const a of [-1,1,1.3])for(const progress of [0,.38,1]){
    const g=plane([x0,7],[-5,6],[52,22,472,312]);
    const [A,B,C]=radicalPath(g,-6,2,a,progress);
    if(x0<=-6)assert.equal(A[0],B[0]);
    for(const t of [0,.1,.3,.5,.75,1]){
      const [x,y]=[0,1].map(i=>A[i]*(1-t)**2+2*t*(1-t)*B[i]+t*t*C[i]);
      assert.ok(Math.abs((y-2)**2/a**2-(x+6))<1e-10);
      assert.ok((y-2)*a>=-1e-9);
    }
  }
  assert.deepEqual(radicalPath({x0:-11,x1:-7},-6),[]);
  assert.throws(()=>radicalPath({},-6,0,0));
});
