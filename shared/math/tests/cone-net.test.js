import { test } from "node:test";
import assert from "node:assert/strict";
import { coneNet } from "../models/cone-net.js";
import { distance } from "../models/plane.js";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
test("cone opens without altering a generator, rim length or a parallel section",()=>{
  for(const [r,h] of [[3,4],[5,1],[.5,9]]){
    for(const t of [0,.08,.5,.75,1]){
      const {U,s,point,alpha,R,H,M}=coneNet(r,h,t);
      near(alpha*R,U);near(H*H+R*R,s*s);
      if(!t){near(H,h);near(distance(point(0),point(U)),0);}
      if(t===1){near(H,0);near(s*s*alpha/2,M);}
      for(const f of [.1,.7,1]){
        const v=U*.25,delta=U*.00001;
        near(distance(point(v,s*f),[0,0,0]),f*s);
        near(distance(point(v-delta,s*f),point(v+delta,s*f))/(2*delta),f);
      }
    }
  }
  assert.throws(()=>coneNet(3,4,1.1),RangeError);
});
