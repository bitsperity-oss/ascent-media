import test from "node:test";
import assert from "node:assert/strict";
import { frameGrid,changeRuns } from "../../../tools/math/frame-grid.js";

test("every slider position belongs to the correct edit exactly once",()=>{
  const keys=[0,.3,1,7.1,14.7,62,70],total=78;
  const shots=frameGrid(total,keys);
  const all=shots.flatMap(r=>r.values);
  assert.deepEqual(all,Array.from({length:781},(_,i)=>i/10));
  for(const {values,index} of shots){
    assert.equal(values[0],keys[index]);
    assert.ok(values.every(t=>keys.findLastIndex(u=>t>=u)===index));
  }
  assert.ok(shots.at(-2).values.includes(69.9));
  assert.deepEqual(frameGrid(total,keys,{from:69.9,to:70}).map(r=>r.values),[[69.9],[70]]);
});

test("fractional edits, one-point requests and off-grid ends do not eat adjacent ticks",()=>{
  const grid=frameGrid(1.05,[0,.045,.112,.119,.301],{rate:10});
  assert.deepEqual(grid.flatMap(r=>r.values),[0,.045,.1,.112,.119,.2,.3,.301,.4,.5,.6,.7,.8,.9,1,1.05]);
  for(const t of [0,.5,1.5,2])assert.deepEqual(frameGrid(2,[0,.5,1.5],{from:t,to:t}).map(r=>r.values),[[t]]);
  assert.deepEqual(frameGrid(5,[0,1.5,3],{from:2.01,to:2.04})[0].values,[2.01,2.04]);
  assert.throws(()=>frameGrid(30,[0,20,20]),RangeError);
  assert.throws(()=>frameGrid(30,[0],{rate:Infinity}),RangeError);
  assert.throws(()=>frameGrid(30,[0],{from:11,to:10}),RangeError);
});

test("a sustained change and isolated jumps receive different review marks",()=>{
  const times=Array.from({length:10},(_,i)=>i/10);
  assert.deepEqual(changeRuns(times,[3,0,1,10,5,0,1,1,1]),[
    {from:.2,to:.5,steps:3,peak:10,total:16},
    {from:.6,to:.9,steps:3,peak:1,total:3}
  ]);
  assert.deepEqual(changeRuns(times,[0,100,0,100,0,100,21,0,5]),[]);
  assert.deepEqual(changeRuns([4],[]),[]);
  assert.throws(()=>changeRuns([1,2],[]),RangeError);
});
