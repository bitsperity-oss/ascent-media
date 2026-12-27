import test from "node:test";
import assert from "node:assert/strict";
import { distribute,supply } from "../models/flow.js";
test("no water is lost at the junction for any opening of three gates",()=>{
  for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
    const flows=distribute(12,[a,b,c]);
    assert.ok(Math.abs(flows.reduce((x,y)=>x+y,0)-(a+b+c?12:0))<1e-10);
    if(!a)assert.equal(flows[0],0);
  }
  assert.deepEqual(distribute(12,[1,2,3]),[2,4,6]);
});
test("constant independent supply and joint throughput are different models",()=>{
  assert.equal(supply(3,1,24).time,8);
  assert.equal(supply(4,1,24).time,6);
  assert.equal(supply(1,5,30).time,6);
  assert.equal(supply(2,3,30).time,5);
  assert.equal(supply(0,5,30).time,Infinity);
  assert.throws(()=>supply(3,-1,24));
});
