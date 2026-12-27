import { closeUp,localFrame } from "../models/close-up.js";
import assert from "node:assert/strict";
import test from "node:test";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test("The loupe keeps slope, distance ratios and the selected point at every scale",()=>{
  for(const z of [1,5,50,2500]){
    const g=closeUp([4,2],z,[25,45,380,304]);
    near(g.sx,z);near(g.sy,z);near(g.x(4),215);near(g.y(2),197);
    const [u,v]=g.point(5,2.25);near((197-v)/(u-215),.25);
  }
  assert.throws(()=>closeUp([0,2],0,[0,0,200,200]));
});
test("The local basis is orthonormal, including a vertical normal",()=>{
  for(const m of [0,-5,1/4,7]){
    const a=localFrame([4,2],m),[u,v]=a.coordinates(a.point(1.7,-2));
    near(u,1.7);near(v,-2);
    const [x,y]=a.point(0,3);
    near((x-4)+m*(y-2),0);near(Math.hypot(x-4,y-2),3);
    if(m){near(a.normal(x),y);near(a.normalSlope*m,-1);}
    else {assert.equal(a.normal,null);near(x,4);}
  }
  const sq=localFrame([4,2],.25);
  near(sq.tangent(4.1),2.025);near(sq.normal(4.5),0);
});
