import test from "node:test";
import assert from "node:assert/strict";
import { Fraction } from "../core/numbers.js";
import { dailyRain,eventLevel } from "../models/daily-rain.js";

test("Drei Abende mit fünf Reihen zu je 750 ml, nur der neue Zufluss verliert ein Viertel",()=>{
  const run=dailyRain({area:2,loss:25,initial:4,capacity:10},
    [0,4,1].map(depth=>({depth,demand:new Fraction(15,4)})));
  assert.deepEqual(run.days.map(d=>String(d.end)),["1/4","5/2","1/4"]);
  assert.ok(run.gross.equals(10));
  assert.ok(run.lost.equals(new Fraction(5,2)));
  assert.ok(run.inlet.equals(new Fraction(15,2)));
  assert.ok(run.need.equals(new Fraction(45,4)));
  assert.ok(run.missing.equals(0));
});

test("Zeitpunkt der Entnahme bestimmt den Überlauf und die verfügbare Menge am Folgetag",()=>{
  const run=(before,depth=3)=>dailyRain({area:2,initial:4,capacity:6},
    [{depth,demand:2,before},{depth:0,demand:5}]);
  const early=run(true),late=run(false);
  assert.ok(early.overflow.equals(2)&&early.missing.equals(0)&&early.end.equals(1));
  assert.ok(late.overflow.equals(4)&&late.missing.equals(1)&&late.end.equals(0));
  for(const before of [true,false]){
    const less=run(before,1);
    assert.ok(less.overflow.equals(0)&&less.missing.equals(1));
  }
  const evt=late.events[0],at=t=>eventLevel(evt,late.capacity,t);
  assert.deepEqual(at(1/3),{litres:6,overflow:0,missing:0});
  assert.equal(at(.5).overflow,1);
  assert.throws(()=>at(-.01),RangeError);
});

test("Alle Mengen schließen je Tag und je Plan. Später Regen tilgt eine frühere Lücke nicht",()=>{
  for(const before of [true,false])for(const loss of [0,25,100])for(let i=0;i<34;i++){
    const run=dailyRain({area:"1,8",loss,initial:1,capacity:"6,8"},
      [{depth:new Fraction(i,3),demand:3,before},{depth:5,demand:"2,3",before:!before}]);
    for(const d of [...run.days,run]){
      const enter=d.enter??d.initial;
      assert.ok(enter.add(d.gross).equals(d.end.add(d.served).add(d.overflow).add(d.lost)));
      assert.ok(d.served.add(d.missing).equals(d.need));
      assert.ok(d.end.n>=0n&&d.end.sub(run.capacity).n<=0n);
    }
    if(before)assert.ok(run.missing.sub(2).n>=0n);
    for(const evt of run.events){
      const current=eventLevel(evt,run.capacity,1);
      assert.ok(Math.abs(current.litres-evt.end.number())<1e-10);
      assert.ok(Math.abs(current.missing-(evt.missing?.number()??0))<1e-10);
      assert.ok(Math.abs(current.overflow-(evt.overflow?.number()??0))<1e-10);
    }
  }
  for(const demand of [-1,0])assert.throws(()=>dailyRain({area:1,initial:2,capacity:1},[{demand,depth:2}]),RangeError);
  assert.throws(()=>dailyRain({area:2,capacity:4},[{demand:-1,depth:0}]),RangeError);
});
