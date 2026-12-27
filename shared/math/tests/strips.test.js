import test from "node:test";
import assert from "node:assert/strict";
import { strips,stripEdges,sampledTrace,paintSamples } from "../models/strips.js";

test("A last partial strip counts once, and sampled linear flows preserve their volume",()=>{
  assert.deepEqual(stripEdges(0,24,7),[0,7,14,21,24]);
  assert.deepEqual(stripEdges(0,.3,.1),[0,.1,.2,.3]);
  assert.deepEqual(stripEdges(-1,1,7),[-1,1]);
  for(const w of [.345,1.3333333333333333,7.99,24,8]){
    const r=strips(x=>1+x/2,stripEdges(0,24,w));
    assert.ok(Math.abs(r.balance-168)<1e-10);
    assert.ok(Math.abs(r.cells.at(-1).prior+r.cells.at(-1).amount-168)<1e-10);
  }
  assert.throws(()=>stripEdges(0,1,0));assert.throws(()=>strips(x=>x,[0,1,1]));
});
test("Discharge has two meanings, and endpoint samples are ordered only with monotonicity",()=>{
  const r=strips(x=>x<2?3:-2,[0,2,5]);
  assert.equal(r.balance,0);assert.equal(r.total,12);
  assert.equal(r.gain,6);assert.equal(r.loss,6);
  assert.equal(strips(x=>x*x,stripEdges(0,1,.25),0).balance,14/64);
  assert.equal(strips(x=>x*x,stripEdges(0,1,.25),1).balance,30/64);
});
test("Rapid reverse strokes interpolate skipped knots, a tap changes just one",()=>{
  const base=[0,0,0,0,0];
  const next=paintSamples(base,[4,8],[0,0]);
  assert.deepEqual(next,[0,2,4,6,8]);
  const fixed=paintSamples(next,[2,4],[2,9]);
  assert.deepEqual(fixed,[0,2,9,6,8]);
  const f=sampledTrace(fixed,0,24);
  assert.equal(f.value(9),5.5);assert.equal(f.value(24),8);
  assert.equal(f.balance,126);assert.deepEqual(base,[0,0,0,0,0]);
  assert.throws(()=>f.value(25));
});
