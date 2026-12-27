import test from "node:test";
import assert from "node:assert/strict";
import {tube,marble} from "../models/wire.js";
import { delta3,move3 } from "../models/space-frame.js";
import { dotProduct } from "../models/plane.js";
import { clamp } from "../core/numbers.js";
import { roundBuffer } from "../view/round-buffer.js";
import {wireHouse,tableShadow,onThread,tablePoint} from "../models/wire-house.js";

// Independent oracle. Find the foremost point whose 3D distance to
// the segment is within the given radius, by bisection along each ray.
function reference(a,b,x,y,r){
  const v=delta3(a,b),d2=dotProduct(v,v),u=v.slice(0,2);
  const closest=(p,w,len)=>len?clamp(dotProduct(delta3(a.slice(0,p.length),p),w)/len):0;
  const inside=z=>{
    const p=[x,y,z],t=closest(p,v,d2);
    return Math.hypot(...delta3(move3(a,v,t),p))<=r;
  };
  const t=closest([x,y],u,dotProduct(u,u));
  let lo=move3(a,v,t)[2],hi=Math.max(a[2],b[2])+r+1;
  if(!inside(lo))return -Infinity;
  for(let k=0;k<34;k++){
    const m=(lo+hi)/2;
    if(inside(m))lo=m;else hi=m;
  }
  return lo;
}
test("Analytic wire surfaces agree with point-to-segment distance on the front and at both caps",()=>{
  const path=[[2,1,0],[2,1,2.4]];
  assert.deepEqual(tube(path,.06).path,path);
  for(const edge of [[],[path[1]],[path[0],path[0]]])assert.throws(()=>tube(edge,.02));
  assert.throws(()=>marble(path[1],0));
  const w=43,h=35,r=3.12,a=[16.2,11.44,4];
  const buffer=roundBuffer(w,h);
  for(const b of [[16.2,11.44,14],[16.2,31.18,-4],[2.12,2.4,-12],[38,5.2,3],[-3.4,36,22],[22,14.4,100]]){
    buffer.clear();
    buffer.sweep(a,b,r,(_,x,y,z)=>{
      assert.ok(z>=0&&Math.abs(Math.hypot(x,y,z)-1)<1e-10);
    });
    for(const [k,q] of buffer.depths.entries()){
      const z=reference(a,b,k%w+.5,Math.floor(k/w)+.5,r);
      if(z===-Infinity)assert.equal(q,z);
      else assert.ok(Math.abs(q-z)<1e-5,"Tiefe "+k+": "+q+" ≠ "+z);
    }
  }
});
test("An occluding bead survives either drawing order",()=>{
  const buffer=roundBuffer(32,32);
  const c=[12.5,15.5,7];
  for(const reverse of [false,true]){
    buffer.clear();
    const ball=()=>buffer.sphere(c,3,()=>{});
    const wire=()=>buffer.sweep([2,15.5,2],[32,15.5,2],2,()=>{});
    if(reverse){ball();wire();}else{wire();ball();}
    assert.equal(buffer.depths[15*32+12],10);
    assert.equal(buffer.depths[15*32+5],4);
  }
});
test("A vertical fibre is mapped to a single tabletop point, without collapsing its neighbours",()=>{
  const house=wireHouse();
  for(const q of [-5,.68,1,1.3,1.7,2.25,8])assert.deepEqual(tableShadow(onThread(q)),tablePoint);
  for(const height of [.44,1.15,1.54]){
    const data=house.at(height,1.9);
    for(const bead of data.beads)assert.deepEqual(tableShadow(bead.shape.path[0]),data.foot);
    assert.ok(data.shell.every(({shape})=>shape.path.every(q=>q[2]>=0)));
  }
  assert.notDeepEqual(tableShadow([2,1.01,2]),tablePoint);
  assert.throws(()=>house.at(1.81,1.85));
});
