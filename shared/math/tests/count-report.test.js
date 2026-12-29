import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction as Q} from "../core/numbers.js";
import {countReport,twoReports,reportsFor} from "../models/count-report.js";

test("The share grows by half but the headcount can grow, remain constant or fall",()=>{
  const old=countReport(12,48);
  for(const [newCount,total,added,change] of [[18,48,6,50],[12,32,0,0],[9,24,-3,-25]]){
    const row=twoReports(old,countReport(newCount,total));
    assert.equal(String(row.points),"25/2");
    assert.ok(row.relative.equals(50));
    assert.equal(row.added,added);
    assert.ok(row.change.equals(change));
  }
  const empty=twoReports(countReport(0,12),old);
  assert.equal(empty.change,null);
  assert.equal(empty.relative,null);
  assert.equal(String(empty.points),"25");
});
test("Reconstruction includes exactly those headcounts compatible with the report",()=>{
  for(let d=1;d<=40;d++)for(let n=0;n<=d;n++){
    const candidates=reportsFor(new Q(n,d),3,80);
    const expected=[];
    for(let i=3;i<=80;i++)if(i*n%d===0)expected.push([i*n/d,i]);
    assert.deepEqual(candidates.map(q=>[q.marked,q.all]),expected);
    for(const c of candidates)assert.ok(c.ratio.equals(new Q(n,d)));
  }
  for(const args of [[0,0],[-1,8],[6,5],[2.5,8]])assert.throws(()=>countReport(...args));
  assert.throws(()=>reportsFor(new Q(7,4),4,16));
  assert.throws(()=>reportsFor(new Q(1),1,10001));
  assert.deepEqual(reportsFor(new Q(1,8),1,7),[]);
});
