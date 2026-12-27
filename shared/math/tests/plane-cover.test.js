import test from "node:test";
import assert from "node:assert/strict";
import { planeCover } from "../models/plane-cover.js";
import { planeWindow } from "../models/plane-window.js";
import { spaceLine } from "../models/space-line.js";
import { lineWindow } from "../models/line-window.js";
import { unit3,move3 } from "../models/space-frame.js";
import { dotProduct } from "../models/plane.js";

const box=[[-1,1],[-1,1],[-1,1]],world=[[-2,2],[-2,2],[-2,2]];
const path=(P,v)=>lineWindow(spaceLine(P,v),world);
test("The hidden interval belongs to the finite rock, even when the path stays behind its plane",()=>{
  const E=planeWindow([0,0,1,0],box),eye=[0,0,1];
  assert.deepEqual(planeCover(path([0,0,-1],[1,0,0]),E,box,eye),
    [{a:-2,b:-1,hidden:false},{a:-1,b:1,hidden:true},{a:1,b:2,hidden:false}]);
  for(const h of [0,1])assert.equal(planeCover(path([0,0,h],[1,0,0]),E,box,eye)[0].hidden,false);
  assert.deepEqual(planeCover(path([0,0,0],[0,0,1]),E,box,eye),[{a:-2,b:0,hidden:true},{a:0,b:2,hidden:false}]);
  assert.equal(planeCover(path([0,0,-1],[1,0,0]),E,box,[1,0,0])[0].hidden,false);
});
test("Oblique and orthographic occlusion agrees with ray hits in either viewing direction",()=>{
  for(const row of [[1,-2,3,1],[1,1,0,0],[0,1,0,-1]])for(const eye of [[1,.35,.35],[-1,2,-1],[3,1,2]].map(unit3)){
    const E=planeWindow(row,box),den=dotProduct(E.unit,eye);
    for(const dir of [[1,1,1],[0,1,0],[2,-1,2]]){
      const w=path([1,0,-1],dir),pieces=planeCover(w,E,box,eye);
      assert.equal(pieces[0].a,w.from);assert.equal(pieces.at(-1).b,w.to);
      for(const [i,{a,b,hidden}] of pieces.entries()){
        if(i)assert.equal(a,pieces[i-1].b);
        for(const h of [.07,.3,.63,.94]){
          const X=w.at(a+(b-a)*h),d=-E.dist(X)/den;
          assert.equal(hidden,Math.abs(den)>1e-10&&d>1e-9&&move3(X,eye,d).every(q=>Math.abs(q)<1+1e-8));
        }
      }
    }
  }
});
