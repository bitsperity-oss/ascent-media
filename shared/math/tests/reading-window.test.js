import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { commonRange } from "../models/interval.js";
import { readingWindow } from "../models/reading-window.js";

test("Every midpoint has just one owner. Zero has no negative preimages",()=>{
  for(const step of [new Q(1,10),new Q(1,2),new Q(1),new Q(10),new Q(100)]){
    for(let i=0;i<=12;i++){
      const window=readingWindow(step.mul(i),step);
      const {band,shown,read}=window;
      assert.ok(band.has(band.lo)&&!band.has(band.hi));
      assert.ok(read(band.lo).equals(shown));
      assert.ok(read(band.hi).equals(shown.add(step)));
      for(let j=0;j<=253;j++){
        const v=step.mul(j).div(20);
        assert.equal(read(v).equals(shown),band.has(v));
      }
    }
  }
  assert.throws(()=>readingWindow(2).read(-1));
  assert.throws(()=>readingWindow(2,0));
  assert.throws(()=>readingWindow(123,10));
});

test("Two indications agree precisely on their common half-open interval",()=>{
  const large=readingWindow(800,100);
  const small=readingWindow(750,10);
  const same=commonRange(large.band,small.band);
  assert.ok(same.lo.equals(750)&&same.hi.equals(755));
  assert.ok(same.has(750)&&!same.has(755));
  assert.ok(commonRange(large.band,readingWindow(740,10).band).empty);
  const meter=readingWindow(2),wood=new Q(156,100);
  assert.ok(meter.read(wood).mul(2).equals(4));
  assert.ok(meter.read(wood.mul(2)).equals(3));
});
