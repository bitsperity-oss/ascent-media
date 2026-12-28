import test from "node:test";
import assert from "node:assert/strict";
import { boxClearance,pickBox } from "../core/footprints.js";
import { random,mix } from "../core/numbers.js";

test("the two axes, contact, contained boxes, hit order and an absent neighbour",()=>{
  const boxes=[[7,8,2,6],[9,9,2,8],[6,15,8,2]];
  assert.deepEqual(boxClearance(boxes),{gap:0,pair:[0,1],at:0});
  assert.equal(pickBox(boxes,8,8),1);
  assert.equal(pickBox(boxes,7,10),0);
  assert.equal(pickBox(boxes,16,19),-1);
  assert.equal(boxClearance([[0,0,10,8],[0,0,2,2]]).gap,-5);
  assert.deepEqual(boxClearance(boxes.slice(1)),{gap:1,pair:[0,1],at:0});
  assert.deepEqual(boxClearance([]),{gap:Infinity,pair:null,at:0});
});

test("narrow swaps between probes and changes of separating axis",()=>{
  const start=[[0,0,1,1],[1337,0,1,1]],end=[[10000,0,1,1],start[1]];
  const result=boxClearance(start,end);
  assert.ok(Math.abs(result.gap+1)<1e-10);
  assert.ok(Math.abs(result.at-.1337)<1e-12);
  const a=[[0,0,2,2],[8,0,2,2]],b=[a[0],[0,8,2,2]];
  assert.deepEqual(boxClearance(a,b),{gap:2,pair:[0,1],at:.5});
  // A single endpoint test would miss the overlap in the middle.
  assert.equal(boxClearance([a[0],[3,0,4,4]],[a[0],[0,3,4,4]]).gap,-1.5);
});

test("the analytic minimum is attained and is a lower bound during rescaling and reversal",()=>{
  const rand=random(914);
  const layout=()=>Array.from({length:6},()=>[rand()*80,rand()*60,rand()*20,rand()*20]);
  for(let k=0;k<40;k++){
    const a=layout(),b=layout();
    const {at,gap}=boxClearance(a,b);
    const value=t=>boxClearance(a.map((box,i)=>box.map((x,j)=>mix(x,b[i][j],t)))).gap;
    assert.ok(at>=0&&at<=1&&Math.abs(value(at)-gap)<1e-10);
    assert.ok(Math.abs(boxClearance(b,a).gap-gap)<1e-10);
    for(let i=0;i<=100;i++)assert.ok(value(i/100)>=gap-1e-10);
  }
  for(const bad of [null,[[1,2]],[[1,2,3,-4]],[[1,2,3,NaN]],Array(1)])
    assert.throws(()=>boxClearance(bad),RangeError);
  assert.throws(()=>boxClearance(layout(),[]),RangeError);
  assert.throws(()=>pickBox([],0,Infinity),RangeError);
});
