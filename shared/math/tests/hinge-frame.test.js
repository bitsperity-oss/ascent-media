import assert from "node:assert/strict";
import test from "node:test";
import { hingeFrame } from "../models/hinge-frame.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8, x+" ≠ "+y);
const length=([x,y],[a,b])=>Math.hypot(x-a,y-b);
test("Orbit keeps both right triangles hinged without ever stretching the common edge",()=>{
  for(const vector of [[2,-3,6],[1,1,1],[9,4,12],[4,-1,.2]])for(let mask=0;mask<8;mask++){
    const [x,y,z]=vector.map((d,i)=>d*(mask&(1<<i)?-1:1));
    const orbit=hingeFrame([x,y,z]);
    for(let i=0;i<=200;i++){
      const c=orbit.at(i/200),corners=orbit.points.map(c.project);
      const [o,a,d,b]=corners;
      near(o[1],d[1]);
      near(d[0],b[0]);
      near(length(o,d)/c.unit,Math.hypot(x,y));
      for(const [u,v] of corners){
        assert.ok(u>79.999&&u<680.001&&v>54.999&&v<331.001);
      }
      assert.ok((a[1]-o[1])*(b[1]-o[1])<=1e-8);
      if(i===0){
        near(length(o,a)/c.unit,Math.abs(x));near(length(a,d)/c.unit,Math.abs(y));near(length(d,b),0);
      }
      if(i===200){
        near(length(d,b)/c.unit,Math.abs(z));near(length(o,b)/c.unit,Math.hypot(x,y,z));
      }
    }
  }
});
test("A missing triangle does not silently acquire a third direction",()=>{
  for(const vector of [null,[1,2],[0,2,1],[1,2,NaN],[1,,3]])assert.throws(()=>hingeFrame(vector),RangeError);
  const {at}=hingeFrame([1,2,3]);
  for(const t of [NaN,-.1,1.01,Infinity])assert.throws(()=>at(t),RangeError);
});
