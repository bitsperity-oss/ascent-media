import test from "node:test";
import assert from "node:assert/strict";
import { exchange } from "../models/exchange.js";
import { lightPassage } from "../models/light-passage.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test("simultaneous exchange preserves weighted light, including fractional remainders",()=>{
  for(const [p,q] of [[0,0],[.2,.1],[.95,.35],[1,1],[0,1]]){
    const law=exchange(p,q);
    for(const v of [[300,0],[100,200],[198,102],["77/3","823/3"]]){
      const step=law.step(v),run=lightPassage(step);
      for(let j=0;j<=32;j++){
        const s=run.sample(j/32);
        near(s.a+s.b,300);
        if(!j)near(s.a,step.from[0].number());
        if(j===32)near(s.a,step.to[0].number());
        assert.ok(s.spots.every(p=>p.x>15&&p.x<745&&p.y>90&&p.y<325));
      }
    }
  }
});
