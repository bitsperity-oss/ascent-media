import test from "node:test";
import assert from "node:assert/strict";
import { bend } from "../models/bend.js";

test("Drahtlängen bleiben bis zum rechten Winkel erhalten",()=>{
  for(const [n,b] of [[120,45],[100,99],[2,1],[1,.03],[51.8,11.1]]){
    for(let i=0;i<=1000;i++){
      const {point,start,end,normal,remaining}=bend(n,b,i/1000);
      assert.deepEqual(point(b),[0,0]);
      assert.equal(Math.hypot(...start),b);
      assert.ok(Math.abs(Math.hypot(...end)-remaining)<1e-10);
      assert.ok(Math.abs(normal[0]*end[0]+normal[1]*end[1])<1e-10);
      assert.ok(Math.abs(Math.hypot(...point((n+b)/2))*2-remaining)<1e-10);
      if(i===1000)assert.deepEqual(end,[0,-remaining]);
    }
  }
  for(const pos of [0,-5,50,51,NaN])assert.throws(()=>bend(50,pos,1),RangeError);
  for(const pos of [-1,NaN,51])assert.throws(()=>bend(50,10,.5).point(pos),RangeError);
});
