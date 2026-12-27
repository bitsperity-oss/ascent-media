import test from "node:test";
import assert from "node:assert/strict";
import { meanProcedure,meanTrials,planMeans,criticalValue } from "../models/mean-interval.js";

test("Known sigma: distinguish coverage at the exact quantile from use of a rounded multiplier",()=>{
  assert.ok(Math.abs(criticalValue(.95)-1.959963984540054)<1e-12);
  const exact=meanProcedure(16,2),P=meanProcedure(16,2,{z:1.96});
  assert.equal(P.se,.5);assert.equal(P.half,.98);
  assert.ok(Math.abs(exact.coverage-.95)<1e-14);
  assert.ok(P.coverage>.95&&P.coverage<.95001);
  const interval=P.estimate(12);
  assert.equal(interval.lo,11.02);assert.equal(interval.hi,12.98);
  assert.equal(interval.contains(11.02),true);
  assert.equal(P.predict(12).kind,"prediction");
  for(let i=0;i<60;i++){
    const mean=i/3;
    assert.equal(P.estimate(mean).contains(12),P.predict(12).contains(mean));
  }
  assert.equal(meanProcedure(36,2).width,meanProcedure(9,2).width/2);
  for(const z of [-1,0,1,1.3,NaN])assert.throws(()=>criticalValue(z));
  for(const n of [0,.5,-2])assert.throws(()=>meanProcedure(n,2));
  assert.throws(()=>meanProcedure(15,0));
});
test("Planning certifies both the first possible count and its predecessor with rational arithmetic",()=>{
  const N=planMeans(2,.5);
  assert.equal(N.count,62);assert.equal(String(N.lower),"38416/625");
  assert.ok(!N.before.enough&&N.at.enough&&N.at.half<=.5&&N.before.half>.5);
  assert.equal(planMeans(2,.98).count,16);
  assert.equal(planMeans(1,2).before,null);
  for(const n of [0,-1])assert.throws(()=>planMeans(2,n));
  for(const s of [.1,.3,1,3.8,12.7])for(const w of [.01,.54,1,3.4]){
    const q=planMeans(s,w);
    assert.ok(q.at.enough&&!q.before?.enough);
  }
});
test("Repeated samples actually yield their plotted interval and count, independent of playback length",()=>{
  const p=meanProcedure(16,2),d=meanTrials(12,p,1100,{keep:true});
  assert.deepEqual(meanTrials(12,p,11,{keep:true}).rows,d.rows.slice(0,11));
  assert.ok(d.hits>990&&d.hits<1095);
  let hits=0;
  for(const row of d.rows){
    assert.equal(row.value,row.sample.reduce((x,v)=>x+v)/16);
    assert.equal(row.hit,row.lo<=12&&row.hi>=12);hits+=Number(row.hit);assert.equal(hits,row.hits);
  }
});
