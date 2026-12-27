import test from "node:test";
import assert from "node:assert/strict";
import { axial,diskStack } from "../view/axial.js";
import { powerCup } from "../models/power-cup.js";

test("roll preserves depth, true meridian lengths and the axial measurement",()=>{
  for(const pitch of [0,.3,.85]){
    const options={length:4,scale:70,pitch},upright=axial({...options,roll:0});
    for(const roll of [0,.3,.6,1.3,Math.PI/2]){
      const c=axial({...options,roll});
      const dist=([x,y],[u,v])=>Math.hypot(u-x,v-y);
      assert.ok(Math.abs(dist(c.at(0),c.at(4))-4*70*Math.cos(pitch))<1e-8);
      assert.ok(Math.abs(dist(c.at(4),c.at(4,2))-140)<1e-8);
      assert.equal(c.depth([2,4,3]),upright.depth([2,4,3]));
    }
  }
});
test("cylinders occupy the partition intervals except a zero-radius term",()=>{
  const cup=powerCup(4,2,1);
  for(const side of [0,.5,1]){
    const z=new Set();
    diskStack({vertex:q=>{z.add(q[2]);return q;},triangle(){},quad(){},c:axial({length:4,scale:1})},cup.disks(4,side));
    assert.deepEqual([...z].sort(),side?[0,1,2,3,4]:[1,2,3,4]);
  }
});
