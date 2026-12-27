import assert from "node:assert/strict";
import test from "node:test";
import { journey,secant,drift } from "../models/rates.js";

test("Position samples survive frame boundaries, pauses and a changing current",()=>{
  for(const steps of [1,5,60]){
    const s=drift();
    for(let i=0;i<steps;i++)s.advance(1.5/steps);
    s.set(2);s.advance(1.5);s.set(0);s.advance(6);
    assert.ok(s.end);
    assert.equal(s.marks.length,9);
    for(const [t,x] of s.marks)assert.ok(Math.abs(x-[0,1,2.5,4.5,4.5,4.5,4.5,4.5,4.5][t])<1e-9);
    const m=s.marks;m[0][1]=100;
    assert.equal(s.marks[0][1],0);
    assert.throws(()=>s.advance(-3));
  }
});
test("A stop adds time, a return adds distance and cancels displacement",()=>{
  const data=journey([[0,0],[3,6],[5,6],[8,0]]);
  assert.deepEqual(data.legs.map(v=>v.velocity),[2,0,-2]);
  assert.equal(data.velocity,0);assert.equal(data.speed,1.5);
  assert.throws(()=>journey([[2,1],[2,4]]));
});
test("Distinct secants approach a smooth point but give opposite sides at a corner",()=>{
  for(const h of [-.5,-.001,.001,1]){
    assert.ok(Math.abs(secant(x=>2*x*x,1,1+h).slope-(4+2*h))<1e-9);
    const line=secant(x=>x<2?2-x:3*(x-2),2,2+h);
    assert.equal(line.slope,h<0?-1:3);
    assert.equal(line.at(2+h),line.v);
  }
  assert.throws(()=>secant(x=>x,0,0));
  assert.throws(()=>secant(Math.sqrt,-1,0));
});
