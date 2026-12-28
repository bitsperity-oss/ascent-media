import test from "node:test";
import assert from "node:assert/strict";
import { stills } from "../core/stills.js";
import { motion,linear } from "../core/motion.js";
import { powerHorn } from "../models/power-tail.js";
import { axial } from "../view/axial.js";

test("stills preserve a whole pose on both sides of each temporal midpoint, including reverse seeks",()=>{
  const pose=stills(0,4,11);
  for(const [t,expected] of [[11,11],[9,11],[7.5,11],[7.499,4],[2,4],[1.999,0],[-1,0],[1e5,11]]){
    const moving=motion(t);
    assert.equal(pose(moving),moving);
    const held=pose(motion(t,true));
    assert.equal(held.t,expected);
    assert.equal(held.range(0,11),motion(expected).range(0,11));
  }
  assert.equal(stills(2)(motion(47,true)).t,2);
  for(const list of [[],[5,4],[4,4],[0,NaN],[0,Infinity]])assert.throws(()=>stills(...list),RangeError);
});

test("a reciprocal horn and its moving cross section always share one camera pose",()=>{
  const pose=stills(0,8,16);
  const positions=new Set();
  for(let i=0;i<=16000;i++)for(const calm of [false,true]){
    const scene=pose(motion(i/1000,calm));
    const zoom=scene.range(0,16),z=10*scene.range(0,14,linear);
    const scale=135-88*zoom,pitch=-.34,center=[128-56*zoom,195];
    const end=1+(842-center[0])/(scale*Math.cos(pitch));
    const horn=powerHorn(end),c=axial({length:horn.h,pitch,scale,focus:0,center});
    const slice=horn.section(z);
    const [x,y]=c.at(z,slice.r);
    assert.ok(x>=0&&x<=760&&y>=0&&y<=400);
    if(calm)positions.add(scene.t);
  }
  assert.deepEqual([...positions],[0,8,16]);
});
