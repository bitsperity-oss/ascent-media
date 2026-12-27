import test from "node:test";
import assert from "node:assert/strict";
import { prism,cylinder,rectangle } from "../models/nets.js";
import { distance } from "../models/plane.js";
import { faceArea } from "../models/hinges.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
test("Straight prism strip, caps and hinge lengths at every pose",()=>{
  for(const base of [rectangle(3,4),[[0,0],[5,0],[3.2,2.4]],[[0,0],[5,0],[6,1],[2,4],[-1,1]]]){
    for(let i=0;i<=30;i++){
      const {M,O,U,sides,panels}=prism(base,5,i/30);
      const area=ps=>ps.reduce((s,f)=>s+faceArea(f.vertices),0);
      near(area(panels),O);near(area(sides),M);
      const end=sides.at(-1).vertices[1];
      if(!i)near(distance(sides[0].origin,end),U);
      if(i===30){
        near(distance(sides[0].origin,end),0);
        sides.forEach((s,j)=>near(distance(s.origin,[...base[j],0]),0));
      }
    }
  }
  const m=prism(rectangle(3,4),5);
  assert.deepEqual([m.G,m.M,m.O,m.V],[12,70,94,60]);
  assert.throws(()=>prism(rectangle(3,4).reverse(),5),RangeError);
});
test("A cylinder unrolls at unit speed in arc length at constant height",()=>{
  for(const t of [0,1e-10,.125,.51,1]){
    for(const n of [12,48,88]){
      const {point,U,G,O,V,panels}=cylinder(2,5,t,n);
      near(G,4*Math.PI);near(O,28*Math.PI);near(V,20*Math.PI);
      for(let i=0;i<=32;i++){
        const s=i*U/32;
        near(distance(point(s),point(s,5)),5);
        near(distance(point(s),point(s+1e-5))/1e-5,1);
        if(t===1)near(distance(point(s),[0,2,0]),2);
      }
      near(distance(point(U/2),[0,0,0]),0);
      if(t===0)near(distance(point(0),point(U)),U);
      if(t===1){
        near(distance(point(0),point(U)),0);
        assert.ok(panels.at(-1).vertices.every(([x,y,z])=>Math.abs(z-5)<1e-8));
      }
    }
  }
});
