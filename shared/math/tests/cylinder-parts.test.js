import test from "node:test";
import assert from "node:assert/strict";
import { cylinderParts } from "../models/cylinder-parts.js";
import { orbit } from "../view/solid.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test("Every disc and every sector has equal volume throughout the separation",()=>{
  for(const [radius,height] of [[2,4],[1,8],[5,.25]])for(const widen of [2,3,4])for(const layers of [1,2,5,8]){
    const pair=cylinderParts({radius,height,widen,layers});
    near(pair.stack.V*pair.count,pair.disc.V*layers);
    for(const t of [0,.17,.5,.71,1]){
      const [a,b]=pair.at(t);
      const volume=part=>part.solid.V*part.sweep/(2*Math.PI);
      for(const q of [...a.parts,...b.parts])near(volume(q),pair.layer.V);
      near(a.parts.reduce((n,q)=>n+volume(q),0),pair.stack.V);
      near(b.parts.reduce((n,q)=>n+volume(q),0),pair.disc.V);
      const scale=324/Math.max(...pair.extents);
      for(const {parts,pitch} of [a,b]){
        const c=orbit({center:[0,0],scale,yaw:0,pitch});
        for(const {solid,origin,start,sweep} of parts)for(const z of [0,solid.h])for(let i=0;i<=16;i++){
          const point=solid.point(z,start+sweep*i/16).map((q,j)=>q+origin[j]);
          const [x,y]=c.project(point);
          assert.ok(Math.max(Math.abs(x),Math.abs(y))<162.0001);
        }
      }
      for(const [i,q] of a.parts.entries())if(i>0){
        assert.ok(q.origin[2]-a.parts[i-1].origin[2]>=q.solid.h-1e-9);
      }
      for(const [i,q] of b.parts.entries()){
        const next=b.parts[(i+1)%b.parts.length],angle=q.start+q.sweep;
        const left=part=>part.origin[1]*Math.cos(angle)-part.origin[0]*Math.sin(angle);
        near(left(next)-left(q),.94*radius*t);
      }
    }
  }
});
test("A sector count cannot be rounded and a cylinder cannot have zero thickness",()=>{
  for(const extra of [{height:0},{widen:2.5},{radius:Infinity},{layers:9}]){
    assert.throws(()=>cylinderParts({radius:2,height:4,...extra}),RangeError);
  }
  assert.throws(()=>cylinderParts({radius:1,height:1}).at(2),RangeError);
});
