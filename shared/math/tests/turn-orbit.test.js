import test from "node:test";
import assert from "node:assert/strict";
import { periodDegrees,quarterTurn,rotateDegrees,turnOrbit,orbitFrame } from "../models/turn-orbit.js";

test("A rosette returns exactly at the first positive multiple of a full turn",()=>{
  for(const [a,count] of [[144,5],[-144,5],[150,12],[72,5],[-90,4],[0,1],[180,2],[137,360]]){
    assert.equal(periodDegrees(a),count);
    const s=turnOrbit([2.5,-1],a);
    for(let i=1;i<count;i++)assert.equal(s.returns(i),false);
    assert.deepEqual(s.at(count),[2.5,-1]);assert.ok(s.returns(2*count));
    assert.equal(s.returns(0),false);
  }
  assert.equal(turnOrbit([0,0],143,1.05).period,1);
  assert.equal(turnOrbit([.000001,0],144,1+Number.EPSILON).period,null);
  assert.throws(()=>turnOrbit([0,0],.1));
  assert.throws(()=>turnOrbit([0,0],90,0));
});
test("Powers of a positive scale and a turn agree with repeated application",()=>{
  for(const q of [.94,1,1.08])for(const a of [-173,0,45,90,120,165]){
    const s=turnOrbit([-1,2],a,q);
    let z=s.start;
    for(let k=0;k<=48;k++){
      const v=s.at(k);
      assert.ok(Math.hypot(v[0]-z[0],v[1]-z[1])<2e-10);
      assert.ok(Math.abs(Math.hypot(...v)-s.radius*q**k)<1e-12);
      z=rotateDegrees(z,a).map(x=>x*q);
    }
  }
  assert.deepEqual(quarterTurn([1,0],-1),[0,-1]);
  assert.deepEqual(quarterTurn([2,1],2),[-2,-1]);
  assert.deepEqual(turnOrbit([2,1],90,2).at(2),[-8,-4]);
});
test("Equal scales and inverse start positions while the paper zooms",()=>{
  for(const zoom of [1,2,17.4]){
    const f=orbitFrame([410,268],53,{zoom});
    assert.deepEqual(f.screen([0,0]),[410,268]);
    for(const z of [[3,0],[-1.4,2.1],[-2.8,-3],[0,1]])assert.deepEqual(f.snap(...f.screen(z)),z);
    assert.deepEqual(f.snap(-900,986),[-3,-3]);
  }
});
