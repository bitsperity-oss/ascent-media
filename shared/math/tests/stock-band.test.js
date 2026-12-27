import test from "node:test";
import assert from "node:assert/strict";
import { stockBand } from "../models/stock-band.js";
import { reservoir } from "../models/water.js";
import { rational } from "../models/triple.js";

const case1={initial:5,rate:4,low:"-1/5",high:"1/5",end:6};
test("offset changes the time of the crest, not just the value at the central time",()=>{
  const family=stockBand(case1);
  assert.throws(()=>family.member("0.201"),RangeError);
  const {lower,upper}=family;
  assert.equal(String(lower.peak.x),"19/5");
  assert.equal(String(upper.peak.x),"21/5");
  assert.equal(String(lower.peak.y),"611/50");
  assert.equal(String(upper.peak.y),"691/50");
  assert.equal(String(upper.peak.y.sub(upper.stock.exact(4))),"1/50");
  for(let i=-20;i<=20;i++){
    const v=family.member(rational(i).div(100));
    assert.ok(v.peak.y.sub(lower.peak.y).n>=0n&&upper.peak.y.sub(v.peak.y).n>=0n);
    for(let s=0;s<=30;s++){
      const t=rational(s).div(5);
      const volume=v.stock.exact(t);
      assert.ok(volume.sub(lower.stock.exact(t)).n>=0n&&upper.stock.exact(t).sub(volume).n>=0n);
      const wet=reservoir(t.number(),5,v.zero.number(),13);
      assert.ok(Math.abs(volume.number()-wet.lost-wet.volume)<1e-12);
    }
  }
});
test("no sign change in the interior leaves the maximum at a boundary",()=>{
  const family=stockBand({initial:20,rate:1,fall:2,low:-2,high:4,end:2});
  assert.equal(String(family.lower.peak.x),"0");
  assert.equal(String(family.upper.peak.x),"2");
  assert.equal(String(family.member(0).peak.x),"1/2");
  for(const patch of [{initial:0,end:10},{low:1},{fall:0},{end:0}])
    assert.throws(()=>stockBand({...case1,...patch}),RangeError);
});
