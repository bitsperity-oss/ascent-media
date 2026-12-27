import test from "node:test";
import assert from "node:assert/strict";
import { fourTiles,projections,rightTriangle } from "../models/pythagoras.js";
import { distance,dotProduct } from "../models/plane.js";
import { minus,perp } from "../models/geometry.js";
import { signedArea } from "../models/polygon.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);

function separated(A,B){
  return [A,B].some(pts=>pts.some((v,i)=>{
    const axis=perp(minus(v,pts[(i+1)%pts.length]));
    const a=A.map(x=>dotProduct(x,axis)),b=B.map(x=>dotProduct(x,axis));
    return Math.max(...a)<Math.min(...b)+1e-8||Math.max(...b)<Math.min(...a)+1e-8;
  }));
}
test("Each Pythagorean tile moves without stretching, leaving the frame or crossing a neighbour",()=>{
  for(const [a,b] of [[4,3],[2,5],[1,1],[.5,8]]){
    const {L,inner,left,right}=fourTiles(a,b,0);
    near(signedArea(inner),L*L-2*a*b);
    near(signedArea(left),a*a);near(signedArea(right),b*b);
    for(let i=0;i<4;i++){
      const v=inner[i],next=inner[(i+1)%4];
      near(distance(v,next),Math.hypot(a,b));
      near(dotProduct(minus(v,next),minus(inner[(i+2)%4],next)),0);
    }
    for(let k=0;k<=100;k++){
      const {triangles}=fourTiles(a,b,k/100);
      for(const [i,t] of triangles.entries()){
        near(signedArea(t),a*b/2);
        near(distance(t[0],t[1]),a);near(distance(t[0],t[2]),b);
        assert.ok(t.flat().every(x=>x>=-1e-9&&x<=L+1e-9));
        for(const v of triangles.slice(i+1))assert.ok(separated(t,v));
        for(const v of k===100?[left,right]:k===0?[inner]:[])assert.ok(separated(t,v));
      }
    }
  }
});
test("The altitude and the two projections match the named legs, including unequal legs",()=>{
  for(const t of [projections(4,9),rightTriangle(5,12),rightTriangle(8,6)]){
    near(t.p+t.q,t.c);near(t.a**2,t.c*t.p);near(t.b**2,t.c*t.q);near(t.h**2,t.p*t.q);
    near(t.h*t.c,t.a*t.b);
    near(dotProduct(minus(t.B,t.C),minus(t.A,t.C)),0);
  }
  assert.throws(()=>projections(0,3));
});
