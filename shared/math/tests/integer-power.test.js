import test from "node:test";
import assert from "node:assert/strict";
import { integerPower } from "../models/integer-power.js";

test("Integer powers respect the visible window, parity and the excluded input",()=>{
  for(const n of [-5,-2,-1,2,3,6]){
    const f=integerPower(n);
    assert.equal(f.value(0),n>0?0:undefined);
    assert.equal(f.value(-2),f.even?f.value(2):-f.value(2));
    for(const [x0,x1,y0,y1] of [[-2,2,-5,5],[.5,2,.8,4],[-3,-.4,-5,-.001],[-2,1.3,1,16]]){
      const paths=f.branches({x0,x1,y0,y1});
      for(const {sign,points} of paths)for(const [x,y] of points){
        assert.ok(x>=x0-1e-8&&x<=x1+1e-8&&y>=y0-1e-8&&y<=y1+1e-8);
        assert.equal(y,f.value(x)||0);assert.ok(n>0||x*sign>0);
      }
    }
  }
  assert.throws(()=>integerPower(0));
});
