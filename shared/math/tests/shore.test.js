import test from "node:test";
import assert from "node:assert/strict";
import { pool } from "../models/shore.js";
import { signedArea } from "../models/polygon.js";
test("Every day's fractional cover agrees with the measured area of the irregular pond",()=>{
  for(const rows of [12,74,120]){
    const water=pool(rows),A=Math.abs(signedArea(water.outline));
    assert.ok(A>100000);
    for(const f of [0,1/32,1/16,1/8,1/4,.5,.75,1]){
      const a=Math.abs(signedArea(water.band(0,f))),b=Math.abs(signedArea(water.band(f,1)));
      assert.ok(Math.abs(a/A-f)<1e-12);
      assert.ok(Math.abs((a+b)/A-1)<1e-12);
    }
    assert.throws(()=>water.edge(1.02));
  }
});
