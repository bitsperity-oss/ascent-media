import test from "node:test";
import assert from "node:assert/strict";
import { move,rotate,reflect,rad,fold,corner,crossing,foot,incircle } from "../models/geometry.js";
import { distance } from "../models/plane.js";

const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,a+" != "+b);
test("three rigid motions and the physical fold preserve even sloping segments",()=>{
  const a=[-3,1],b=[1,4],u=[3,5],v=[-2,-1];
  for(const f of [move([60,-9]),rotate(a,rad(117)),reflect(a,b)])close(distance(u,v),distance(f(u),f(v)));
  const reflectTwice=reflect(a,b);
  close(distance(reflectTwice(reflectTwice(u)),u),0);
  for(let i=0;i<=24;i++){
    const f=fold(a,b,rad(i*7.5));
    close(distance(f(u),f(v)),distance(u,v));
    close(distance(f(a),[...a,0]),0);
  }
  assert.throws(()=>reflect(a,a));
});
test("interior angle sweep crosses the sign change at pi, including obtuse triangles",()=>{
  const O=[0,0],a=[-1,1],b=[-1,-1];
  close(corner(a,O,b).size,Math.PI/2);
  close(corner(b,O,a).sweep,-Math.PI/2);
  for(const c of [[8,1],[2,9],[-6,-.5],[-5,4]]){
    const t=[4,0];
    close(corner(c,O,t).size+corner(O,t,c).size+corner(t,c,O).size,Math.PI);
  }
  assert.throws(()=>corner(O,O,a));
});
test("intersections, feet and incenter in world coordinates",()=>{
  assert.equal(crossing([0,0],[1,1],[0,2],[1,3]),null);
  close(distance(crossing([0,0],[1,1],[0,2],[1,1]),[1,1]),0);
  close(distance(foot([2,4],[0,0],[1,1]),[3,3]),0);
  const c=incircle([0,0],[3,0],[0,4]);
  close(distance(c.center,[1,1]),0);
  close(c.radius,1);
});
