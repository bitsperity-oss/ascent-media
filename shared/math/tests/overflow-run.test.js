import test from "node:test";
import assert from "node:assert/strict";
import { overflowRun } from "../models/overflow-run.js";
import { cuboidTank } from "../models/catchment.js";

test("At the rim stock is stationary during positive excess. After the peak the spill never comes back",()=>{
  const r=overflowRun();
  assert.ok(Math.abs(r.first-(4-Math.SQRT2))<1e-14);
  assert.ok(r.radicand.equals(2));
  assert.ok(r.at(r.first-1e-6).growth>0);
  assert.equal(r.at(r.first).growth,0);
  assert.equal(r.at(3).spill,1);
  assert.equal(r.at(3).volume,12);
  assert.equal(r.at(3).lost,.5);
  assert.equal(r.at(4).spill,0);
  assert.equal(r.at(5).growth,-1);
  assert.deepEqual(["added","lost","removed","volume","free"].map(k=>String(r.final[k])),["8","1","2","10","11"]);
});
test("A roof that just reaches the rim has no positive overflow, including contact at the final instant",()=>{
  const r=overflowRun({capacity:13});
  assert.equal(r.first,4);
  assert.ok(r.touches&&!r.spills&&r.final.lost.equals(0));
  const short=overflowRun({end:2,capacity:11});
  assert.equal(short.first,2);
  assert.ok(!short.spills&&short.final.lost.equals(0));
  assert.equal(overflowRun({end:2}).first,null);
  assert.equal(overflowRun({a:3}).first,null);
  assert.equal(overflowRun({a:0,initial:12}).first,0);
  assert.equal(overflowRun({initial:12}).at(0).spill,4);
  const near=overflowRun({a:10000000,initial:0,capacity:1,end:1});
  assert.ok(Math.abs(near.first-1e-7)<1e-18);
});
test("Animated samples match exact storage, loss, supply and unfulfilled demand on a rational time grid",()=>{
  for(const a of [0,1.3,3,4,4.2,7])for(const capacity of [5,10,12,13,13.82,20]){
    const r=overflowRun({a,capacity});
    let loss=0;
    for(let i=0;i<=120;i++){
      const q=r.exact(i+"/20"),f=r.at(i/20);
      for(const k of ["free","lost","volume","removed","added","missing","q"])
        assert.ok(Math.abs(q[k].number()-f[k])<1e-11);
      assert.ok(q.free.sub(q.lost).add(q.missing).equals(q.volume));
      assert.ok(f.volume>=-1e-12&&f.volume<=capacity+1e-12);
      assert.ok(f.lost>=loss-1e-12);
      assert.ok(Math.abs(f.growth+f.spill+f.drain-Math.max(f.q,0))<1e-10);
      loss=f.lost;
    }
  }
});
test("A rational peak of 13.82 litres distinguishes the two adjacent build heights",()=>{
  const tank=cuboidTank(40,30);
  const peak=overflowRun({a:4.2}).peak;
  assert.equal(String(peak),"691/50");
  assert.equal(String(tank.level(peak)),"691/60");
  assert.ok(overflowRun({a:4.2,capacity:tank.volume(11.51)}).spills);
  assert.ok(!overflowRun({a:4.2,capacity:tank.volume(11.52)}).touches);
  assert.equal(overflowRun({a:4.2,capacity:13.82}).spills,false);
  assert.throws(()=>overflowRun({capacity:4}));
  assert.throws(()=>overflowRun({end:0}));
  assert.throws(()=>overflowRun().exact("13/2"));
  assert.throws(()=>overflowRun().at(NaN));
});
