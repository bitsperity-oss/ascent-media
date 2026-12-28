import test from "node:test";
import assert from "node:assert/strict";
import { decimalDivision } from "../models/decimal-division.js";

test("The first repeated remainder marks the period, a repeated digit need not",()=>{
  for(const [n,d,k,p,r] of [
    [0,4,0,"",""],[3,8,0,"375",""],[2,3,0,"","6"],[1,6,0,"1","6"],
    [1,11,0,"","09"],[1,90,0,"0","1"],[22,7,3,"","142857"],[125,40,3,"125",""],
    [1,125,0,"008",""],[7,12,0,"58","3"]
  ]){
    const q=decimalDivision(n,d);
    assert.deepEqual([q.integer.answer,q.prefix,q.period],[k,p,r]);
    if(r)assert.deepEqual(q.at(p.length),q.at(p.length+r.length*101));
    else assert.equal(q.at(p.length),undefined);
  }
  assert.throws(()=>decimalDivision(1,0));
  assert.throws(()=>decimalDivision(1,7,{limit:5}));
  assert.throws(()=>decimalDivision(1,2).at(-1));
});

test("Every step conserves the dividend. Each nonzero remainder has one successor",()=>{
  for(let n=0;n<40;n++)for(let d=1;d<=96;d++){
    const q=decimalDivision(n,d);
    let r=q.integer.rest;
    const seen=new Set();
    for(const s of q.steps){
      assert.ok(!seen.has(r)&&r>0&&r<d);
      seen.add(r);
      assert.equal(s.carried,r);
      assert.equal(Number(s.available),10*r);
      assert.equal(10*r,Number(s.taken)+s.rest);
      assert.equal(Number(s.taken),d*s.digit);
      r=s.rest;
    }
    assert.equal(r,q.period?q.at(q.begin).carried:0);
    const a=10n**BigInt(q.prefix.length),b=q.period?10n**BigInt(q.period.length)-1n:1n;
    const numerator=BigInt(q.integer.answer)*a*b+BigInt(q.prefix||0)*b+BigInt(q.period||0);
    assert.equal(numerator*BigInt(d),BigInt(n)*a*b);
  }
  const large=decimalDivision(7999999999999999,8000000000000000,{limit:4096});
  assert.equal(large.at(0).available,"79999999999999990");
});
