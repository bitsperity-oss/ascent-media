import test from "node:test";
import assert from "node:assert/strict";
import { sharedUnit } from "../models/shared-unit.js";

test("Collecting lengths preserves each point under changes of common unit",()=>{
  for(let a=1;a<=12;a++)for(let b=1;b<=12;b++){
    const pair=[[2*a+1,a],[b-1,b]],c=sharedUnit(pair),d=sharedUnit(pair,2*c.least);
    assert.ok(c.sum.ratio.equals(d.sum.ratio));
    assert.ok(c.given[0].ratio.add(c.given[1].ratio).equals(c.sum.ratio));
    for(let i=0;i<2;i++){
      assert.ok(c.given[i].ratio.equals(c.scales[i].ratio));
      assert.equal(c.counts[i]*2,d.counts[i]);
    }
  }
  assert.deepEqual(sharedUnit([[1,3],[1,4]]).counts,[4,3]);
  assert.deepEqual(sharedUnit([[3,8],[1,6]]).counts,[9,4]);
  assert.deepEqual(sharedUnit([[1,2],[3,6],[1,4]]).counts,[6,6,3]);
  assert.equal(sharedUnit([[3,6],[1,2]]).least,6);
  assert.throws(()=>sharedUnit([[1,4],[1,6]],6));
  assert.throws(()=>sharedUnit([]));
});
