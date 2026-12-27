import assert from "node:assert/strict";
import test from "node:test";
import { complexAction } from "../models/complex-action.js";
import { complex } from "../models/complex.js";
import { polar } from "../models/rotation.js";

const close=(a,b)=>assert.ok(Math.abs(a-b)<2e-12);
test("The two columns stay perpendicular and positively oriented throughout the rotation and stretch",()=>{
  for(const z of [[1,0],[0,1],[-1,0],[-2,1],[2,2],[0,0],[-2,-3]]){
    const action=complexAction(z);
    for(const t of [0,.25,.5,.75,1]){
      const {first:[a,b],second:[c,d],apply}=action.frame(t);
      close(a*c+b*d,0);close(a*a+b*b,c*c+d*d);
      close(a*d-b*c,(1+t*(action.scale-1))**2);
      const q=apply([2,-1]);close(q[0],2*a-c);close(q[1],2*b-d);
    }
    const {along,across,result}=action.split([2,-1]);
    for(const j of [0,1])close(along[j]+across[j],result[j]);
    assert.deepEqual(result,complex(...z).mul(complex(2,-1)).point);
  }
  assert.equal(complexAction([0,0]).angle,null);
  assert.throws(()=>complexAction([1,undefined]));
});
test("A product can cross the angle cut without moving the projected endpoint",()=>{
  for(const a of [-7,-2,-1,0,2,4.6])for(const b of [-6,-2.4,1,2.1,18]){
    const target=polar(2.4,a+b);
    const image=complexAction(polar(1.2,b)).apply(polar(2,a));
    close(target[0],image[0]);close(target[1],image[1]);
  }
});
