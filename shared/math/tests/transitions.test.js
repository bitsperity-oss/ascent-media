import test from "node:test";
import assert from "node:assert/strict";
import { transitions } from "../core/transitions.js";
test("retarget a quantity during motion, without a jump or restarting other tracks",()=>{
  const moving=transitions({left:100,lift:0});
  moving.change("left",0,3,2);
  moving.change("lift",1,3,4);
  const mid=moving.sample(4);
  assert.equal(mid.value.left,50);
  moving.change("left",80,4,1);
  assert.deepEqual(moving.sample(4),mid);
  assert.deepEqual(moving.sample(5),{value:{left:80,lift:.5},moving:true});
  assert.deepEqual(moving.sample(4.5,true),moving.sample(7));
  moving.change("left",0,8,0);
  assert.deepEqual(moving.sample(8),{value:{left:0,lift:1},moving:false});
  assert.throws(()=>moving.change("state",3,5,1));
  assert.throws(()=>moving.change("lift",1,2,-1));
});
