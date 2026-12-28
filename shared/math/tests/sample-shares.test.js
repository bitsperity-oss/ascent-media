import test from "node:test";
import assert from "node:assert/strict";
import { sampleShares,sharePrefixes } from "../models/sample-shares.js";
import { statistics } from "../models/chance.js";

test("one point per group, stable ranks and independent of optional texture data",()=>{
  const a=sampleShares(10,.62,20,{keep:true}),b=sampleShares(10,.62,50);
  assert.deepEqual(a.rows.map(v=>({...v,bits:null})),b.rows.slice(0,20));
  const counts=Array(11).fill(0);
  for(const row of a.rows){
    assert.equal(row.k,row.bits.reduce((s,x)=>s+x));
    assert.equal(row.value,row.k/10);
    assert.equal(row.rank,counts[row.k]++);
  }
  assert.deepEqual(counts,a.bins);
  assert.notDeepEqual(a.bins,sampleShares(10,.62,20,{seed:38}).bins);
});
test("empirical spread of shares is descriptive with denominator 500",()=>{
  for(const n of [25,100]){
    const a=sampleShares(n,.5,500),v=a.rows.map(r=>r.value),z=statistics(v);
    assert.ok(Math.abs(a.mean-z.mean)<1e-14);
    assert.ok(Math.abs(a.sd**2-z.variance)<1e-14);
    assert.ok(Math.abs(a.sd**2-(a.squares/(500*n*n)-a.mean**2))<1e-14);
    assert.equal(a.modelSD,n===25?.1:.05);
  }
  const exact=sampleShares(1,.5,1);
  assert.equal(exact.sd,0);
  assert.equal(exact.modelSD,.5);
});
test("seeking through the repeated seed experiment counts real observations at every cut",()=>{
  const data=sampleShares(10,.6,10000),at=sharePrefixes(data);
  const counts=Array(11).fill(0);
  for(const [i,row] of data.rows.entries()){
    counts[row.k]++;
    const {bins}=at(i+1);
    assert.deepEqual(bins,counts);
    if(i>=99)assert.ok(Math.max(...bins)/(i+1)<.32);
  }
  for(const [m,k] of [[10000,2487],[550,125],[100,25],[5500,1391],[1000,227],[10000,2487]]){
    assert.equal(at(m).bins[6],k);
    assert.deepEqual(at(m).bins,sampleShares(10,.6,m).bins);
  }
  assert.throws(()=>sharePrefixes({n:1,p:.5,rows:[{k:2}]}),RangeError);
  for(const m of [0,1.2,10001,-1,NaN])assert.throws(()=>at(m),RangeError);
});

test("certain success and failure are deterministic and the domain is enforced",()=>{
  for(const p of [0,1]){
    const a=sampleShares(10,p,31);
    assert.equal(a.bins[p*10],31);
    assert.equal(a.sd,0);
    assert.equal(a.mean,p);
    assert.equal(a.modelSD,0);
  }
  for(const x of [[0,.5,3],[2,.4,0],[1,.2,2.5],[1,1.1,1],[1,-.1,2],[5,NaN,2],[9999,.3,9999]])
    assert.throws(()=>sampleShares(...x),RangeError);
});
