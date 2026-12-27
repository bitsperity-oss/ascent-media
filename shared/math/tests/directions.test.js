import test from "node:test";
import assert from "node:assert/strict";
import { plane,distance } from "../models/plane.js";
import { direction } from "../view/directions.js";

test("direction arrows preserve the rate in model units even on unequal axis scales",()=>{
  for(const end of [2,17,40,130]){
    const g=plane([0,end],[0,100],[80,40,603,259]);
    for(const slope of [-2.5,-1,0,1.5,2,8]){
      const {a,b}=direction(g,1,44,slope,48);
      assert.ok(Math.abs(distance(a,b)-48)<1e-10);
      const [x,y]=g.model(...a),[u,v]=g.model(...b);
      assert.ok(u>x&&Math.abs((v-y)/(u-x)-slope)<1e-10);
    }
  }
  assert.throws(()=>direction(null,1,5,Infinity),RangeError);
});
