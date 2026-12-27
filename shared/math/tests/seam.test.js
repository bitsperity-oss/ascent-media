import test from "node:test";
import assert from "node:assert/strict";
import { seam,approachPair } from "../models/seam.js";
test("One point can fill a hole but cannot remove a jump",()=>{
  const f=x=>x+1,missing=seam(1,{left:f,right:f});
  assert.equal(missing.value(1),undefined);
  assert.equal(missing.limit,2);
  assert.equal(missing.continuous,false);
  assert.equal(seam(1,{left:f,right:f,at:2}).continuous,true);
  assert.equal(seam(1,{left:f,right:f,at:3}).continuous,false);
  for(const at of [-1,0,1,undefined]){
    const j=seam(0,{left:()=>-1,right:()=>1,at});
    assert.equal(j.continuous,false);assert.equal(j.limit,undefined);
    assert.deepEqual(approachPair(j,.25),[[-.25,-1],[.25,1]]);
  }
});
test("A pole has no finite seam value and no finite limit",()=>{
  const r=x=>1/x,s=seam(0,{left:r,right:r,minus:-Infinity,plus:Infinity});
  assert.equal(s.limit,undefined);
  assert.equal(s.continuous,false);
  assert.deepEqual(approachPair(s,.125),[[-.125,-8],[.125,8]]);
  assert.throws(()=>approachPair(s,0));
  assert.throws(()=>seam(0,{left:r,right:r,at:Infinity}));
});
