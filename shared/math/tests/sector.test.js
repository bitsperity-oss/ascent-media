import { test } from "node:test";
import assert from "node:assert/strict";
import { sector,wrapRadius } from "../models/sector.js";
import { distance } from "../models/plane.js";

test("the radius cord preserves unit speed throughout its isometric bending",()=>{
  const c=[175,138],r=74;
  for(const [lift,bend] of [[0,0],[.5,0],[1,0],[1,.2],[1,1]]){
    const cord=wrapRadius(c,r,lift,bend);
    assert.deepEqual(cord(0),[249,138]);
    let length=0;
    for(let i=1;i<=200;i++)length+=distance(cord((i-1)/200),cord(i/200));
    assert.ok(Math.abs(length-r)<.0001);
    if(bend===1)assert.ok(distance(cord(1),sector(r,1).point(c))<1e-8);
  }
  assert.throws(()=>wrapRadius(c,1,.6,1),RangeError);
});
test("arc and area scale differently for one angle",()=>{
  const a=sector(4,3*Math.PI/4),b=sector(8,3*Math.PI/4);
  assert.equal(a.length,3*Math.PI);assert.equal(a.area,6*Math.PI);
  assert.equal(a.fraction,3/8);assert.equal(b.area,4*a.area);assert.equal(b.length,2*a.length);
  assert.equal(sector(2,2*Math.PI).chord,0);
  assert.throws(()=>sector(1,-.1),RangeError);
});
