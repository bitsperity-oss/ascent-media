import { test } from "node:test";
import assert from "node:assert/strict";
import { cabinetBox } from "../models/cabinet-box.js";
import { distance } from "../models/plane.js";

test("Tiefenkanten halbe Länge und 45°, Grundriss und Front in Originalmaßen",()=>{
  for(const [w,d,h,unit] of [[4,3,2,63],[1,1,1,40],[5.3,1.3,7,9]]){
    const {front,back,step,plan,hidden}=cabinetBox(w,d,h,{unit,x:68,y:309});
    const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
    near(distance(front[0],front[1]),w*unit);
    near(distance(front[1],front[2]),h*unit);
    near(step[0],-step[1]);
    for(let i=0;i<4;i++)near(distance(front[i],back[i]),d*unit/2);
    near(distance(plan([0,0]),plan([0,d])),d*unit);
    assert.deepEqual(hidden.map(([a])=>a),[back[0],back[0],back[0]]);
  }
  assert.throws(()=>cabinetBox(0,2,3),RangeError);
});
