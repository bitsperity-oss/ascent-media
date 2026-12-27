import test from "node:test";
import assert from "node:assert/strict";
import { spaceLine } from "../models/space-line.js";
import { commonNormal } from "../models/common-normal.js";
import { equal3,inner,squared,difference,mult } from "../models/triple.js";

const g=spaceLine([0,0,0],[1,0,0]);
test("Every shortest bridge is orthogonal to both lines and matches the projection",()=>{
  for(const [a,b] of [[g,spaceLine([0,0,3],[0,1,0])],
    [spaceLine([1,1,0],[1,1,0]),spaceLine([4,0,2],[0,1,1])],
    [spaceLine(["1/3",2,-1],[2,1,-1]),spaceLine([-2,1,3],[1,-1,1])]]){
    const R=commonNormal(a,b);
    assert.ok(equal3(R.gap,R.projected));
    assert.ok(inner(R.gap,a.u).equals(0)&&inner(R.gap,b.u).equals(0));
    const reverse=commonNormal(spaceLine(b.point("1/2"),mult(b.u,-4)),spaceLine(a.point(3),mult(a.u,5)));
    assert.ok(equal3(R.P,reverse.Q)&&equal3(R.Q,reverse.P));
    for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
      const d=squared(difference(a.point(i),b.point(j)));
      assert.ok(d.sub(R.distance2).n>=0n);
    }
  }
});
test("A zero cross product calls for a line projection. A zero gap need not mean parallelism",()=>{
  for(const [h,type,d] of [[spaceLine([3,0,0],[0,1,0]),"point",0],
    [spaceLine([0,0,3],[0,1,0]),"skew",9],[spaceLine([4,1,2],[-3,0,0]),"parallel",5],
    [spaceLine([4,0,0],[-3,0,0]),"same",0]]){
    const R=commonNormal(g,h);
    assert.equal(R.kind,type);
    assert.ok(R.distance2.equals(d));
    assert.equal(R.projected===null,["parallel","same"].includes(type));
  }
});
