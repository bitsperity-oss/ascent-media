import test from "node:test";
import assert from "node:assert/strict";
import { circleSqueeze } from "../models/squeeze.js";

test("Triangle–sector comparison in radians and symmetry of the two quotients",()=>{
  for(const t of [1e-12,1e-6,.03,.35,.82,1,1.56]){
    const r=circleSqueeze(t),l=circleSqueeze(-t);
    assert.ok(r.inner<=r.sector&&r.sector<=r.outer);
    assert.ok(r.lower<=r.sinc+1e-15&&r.sinc<=1);
    assert.ok(Math.abs(r.cosChange)<=t/2+1e-15);
    assert.ok(r.cosChange<0);
    assert.ok(Math.abs(r.cosChange*t+1-Math.cos(t))<1e-15);
    assert.equal(r.sinc,l.sinc);
    assert.equal(r.cosChange,-l.cosChange);
    assert.ok(Math.abs(r.tip[1]-r.tip[0]*r.tangent[1])<2e-15);
  }
  for(const t of [NaN,0,-0,Math.PI/2,Infinity,-2])assert.throws(()=>circleSqueeze(t),RangeError);
});
