import test from "node:test";
import assert from "node:assert/strict";
import { powerCup,midPower } from "../models/power-cup.js";
import { revolution } from "../models/revolution.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,x+" ≠ "+y);
test("r(x) = sqrt(x) uses area pi*x and yields exactly 8pi in the model",()=>{
  const cup=powerCup();
  for(const x of [0,.01,.5,1,1.27,2,3,4]){
    const s=cup.section(x);
    near(s.r,Math.sqrt(x));near(s.area,Math.PI*x);near(s.volume,Math.PI*x*x/2);
  }
  for(const n of [1,2,3,4,8,19,64,256]){
    const [l,m,r]=[0,.5,1].map(side=>cup.disks(n,side).total);
    near(l,8*Math.PI*(1-1/n));near(m,8*Math.PI);near(r,8*Math.PI*(1+1/n));
  }
  assert.throws(()=>cup.section(4.01),RangeError);
  assert.throws(()=>cup.disks(0),RangeError);
});
test("editing the midpoint recovers the exponent, with unit normals and matching boundary disks",()=>{
  for(const p of [.25,.5,.75,1,1.2,1.5,2]){
    const cup=powerCup(4,2,p);
    near(midPower(2,cup.radius(2)),p);
    for(let i=0;i<=40;i++){
      const x=cup.level(i/40),a=i*.4;
      near(Math.hypot(...cup.normal(x,a)),1);
      const [u,v,z]=cup.point(x,a);
      near(Math.hypot(u,v),cup.radius(x));near(z,x);
      if(x>0)near(cup.normal(x,a).reduce((s,c,k)=>s+c*[p*u/x,p*v/x,1][k],0),0);
    }
    const l=cup.disks(17),r=cup.disks(17,1);
    assert.ok(l.total<cup.V&&cup.V<r.total);
    near(r.total-l.total,Math.PI*4*4/17);
  }
  near(powerCup(4,2,1).V,revolution("cone",2,4).V);
  assert.throws(()=>midPower(2,2),RangeError);
  assert.throws(()=>powerCup(4,2,-1),RangeError);
});
