import test from "node:test";
import assert from "node:assert/strict";
import { fencedBed } from "../models/bed.js";
test("Three sides retain the exact length, including both degenerate rectangles",()=>{
  for(const length of [20,24,28.5]){
    const garden=fencedBed(length);
    for(const d of [0,length/3,length/4,length/2]){
      const b=garden.at(d);
      assert.equal(2*d+b.width,length);
      assert.equal(garden.area.value(d),b.area);
    }
    assert.equal(garden.best.depth,length/4);
    assert.equal(garden.best.slope,0);
  }
  assert.equal(fencedBed(24).best.area,72);
  assert.throws(()=>fencedBed(24).at(13));
});
test("A length or depth limit can independently move the maximum to either end",()=>{
  assert.deepEqual(fencedBed(20,{along:8}).best,{depth:6,width:8,area:48,slope:-4});
  assert.deepEqual(fencedBed(24,{across:4}).best,{depth:4,width:16,area:64,slope:8});
  assert.throws(()=>fencedBed(24,{along:8,across:5}));
});
