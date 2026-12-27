import { test } from "node:test";
import assert from "node:assert/strict";
import { reciprocal } from "../models/reciprocal.js";
test("shifted reciprocal omits one input and one output",()=>{
  const f=reciprocal(6,2,1);
  assert.equal(f.at(2),undefined);
  assert.equal(f.at(1),-5);
  assert.equal(f.at(3),7);
  assert.equal(f.inverse(1),undefined);
  for(const x of [-4,0,1.5,2.1,3,7])assert.ok(Math.abs(f.inverse(f.at(x))-x)<1e-10);
  assert.throws(()=>reciprocal(0));
});
test("no branch crosses the pole, including under reflection or cropping",()=>{
  for(const h of [-2,1,6])for(const v of [-1,1,8])for(const k of [-12,6,24]){
    const f=reciprocal(k,h,v);
    for(const {points,sign} of f.branches({x0:-3,x1:4,y0:-7,y1:8})){
      for(const [x,y] of points){
        assert.ok(x>=-3.00001&&x<=4.00001&&y>=-7.00001&&y<=8.00001);
        assert.equal(Math.sign(x-h),sign);
        assert.ok(Math.abs((x-h)*(y-v)-k)<1e-8);
      }
    }
  }
  const f=reciprocal(24);
  assert.equal(f.branches({x0:-10,x1:10,y0:-10,y1:10}).length,2);
  assert.equal(f.branches({x0:0,x1:10,y0:0,y1:10}).length,1);
  assert.equal(f.branches({x0:-1,x1:1,y0:-1,y1:1}).length,0);
});
