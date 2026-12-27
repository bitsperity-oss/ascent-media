import test from "node:test";
import assert from "node:assert/strict";
import { bins,unitBins,combined } from "../models/histogram.js";
import { binomialLaw } from "../models/bernoulli.js";
import { histScale } from "../view/histogram.js";

test("Histogram area survives class merging and a wrong answer stays wrong",()=>{
  const data=unitBins(binomialLaw(3,.5).groups.map(r=>r.mass));
  assert.deepEqual(data.map(x=>x.center),[0,1,2,3]);
  assert.deepEqual(data.map(x=>x.height),[.125,.375,.375,.125]);
  const b=combined(data,1);
  assert.equal(b[0].b,b[1].a);
  assert.equal(b[1].height,7/24);
  assert.equal(b.reduce((s,x)=>s+x.width*x.height,0),1);
  assert.equal(unitBins([.5,.75]).reduce((s,x)=>s+x.mass,0),1.25);
  assert.throws(()=>bins([1,1],[0]));
  assert.throws(()=>bins([1,2],[-1]));
  const g=histScale(3,{max:1});
  for(const r of data)assert.deepEqual(g.model(...g.point(r.center,r.height)),[r.center,r.height]);
});
