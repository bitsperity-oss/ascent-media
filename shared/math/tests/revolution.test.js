import { test } from "node:test";
import assert from "node:assert/strict";
import { revolution } from "../models/revolution.js";
import { depthBuffer } from "../view/mesh-buffer.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
test("solid measures come from the analytic profile, independent of resolution",()=>{
  for(const [type,area,volume] of [["cylinder",42,36],["cone",24,12],["sphere",36,36],["hemisphere",27,18]]){
    const body=revolution(type,3,4);
    near(body.O/Math.PI,area);near(body.V/Math.PI,volume);
    for(let i=0;i<=100;i++){
      const z=body.level(i/100),point=body.point(z,1.3);
      near(Math.hypot(...body.normal(z,1.3)),1);
      near(Math.hypot(point[0],point[1]),body.section(z).r);
      if(type==="hemisphere")near(body.section(z).area,Math.PI*(9-z*z));
    }
    assert.throws(()=>body.radius(body.h+.1),RangeError);
  }
});
test("intersecting faces hide each other by depth on either side of the crossing",()=>{
  for(const reverse of [false,true]){
    const b=depthBuffer(16,12);
    const paint=[0,1];
    if(reverse)paint.reverse();
    for(const i of paint){
      const v=(x,y)=>[x,y,i?8:x,i?255:0,80,i?0:255];
      b.quad(v(-2,-2),v(18,-2),v(18,14),v(-2,14));
    }
    for(let i=0;i<16*12;i++){
      assert.equal(b.pixels[i*4],i%16<8?255:0);
      assert.equal(b.pixels[i*4+3],255);
    }
    b.clear();assert.ok(b.pixels.every(x=>!x));
  }
});
