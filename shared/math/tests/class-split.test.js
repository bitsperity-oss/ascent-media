import test from "node:test";
import assert from "node:assert/strict";
import { classify } from "../models/classed-sample.js";
import { refine } from "../models/class-split.js";
import { stalk } from "../models/stalk.js";
import { distance } from "../models/plane.js";

test("refinement keeps probability areas even with unequal cell widths and empty bins",()=>{
  const values=[1,1,2,2,3,7,9,10];
  const a=classify(values,[0,3,10]).bars,b=classify(values,[0,.5,3,6,10]).bars;
  for(let i=0;i<=100;i++){
    const bins=refine(a,b,i/100);
    assert.ok(Math.abs(bins.reduce((v,r)=>v+r.height*r.width,0)-1)<1e-14);
    assert.ok(Math.abs(bins[0].mass+bins[1].mass-.5)<1e-14);
  }
  assert.throws(()=>refine(a,classify([0,5,7],[0,2,3,6,10]).bars,.5),RangeError);
});
test("a bowed stalk has the same length after it straightens",()=>{
  for(const bend of [-1,-.25,0,.4,1]){
    const {points}=stalk(17,380,42,0,bend);
    const total=points.slice(1).reduce((s,p,i)=>s+distance(points[i],p),0);
    assert.ok(Math.abs(total-42)<3e-13);
    if(!bend)assert.deepEqual(points.at(-1),[17,338]);
  }
});
