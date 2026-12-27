import test from "node:test";
import assert from "node:assert/strict";
import { storage } from "../models/storage.js";
import { Fraction } from "../core/numbers.js";
test("Tank conserves water across the overflow corner and keeps exact inverse times",()=>{
  const tank=storage({initial:5,rate:3,capacity:26});
  assert.equal(String(tank.when(23)),"6");
  assert.equal(String(tank.when(6)),"1/3");
  assert.equal(tank.when(27),null);
  assert.equal(tank.when(4),null);
  assert.deepEqual(tank.knots(10).map(p=>[+p.t,+p.stock,+p.spill]),[[0,5,0],[7,26,0],[10,26,9]]);
  assert.equal(tank.knots(7).length,2);
  for(let i=0;i<150;i++){
    const t=new Fraction(i,11),{stock,spill}=tank.at(t);
    assert.ok(stock.add(spill).equals(t.mul(3).add(5)));
  }
});
test("Litres and dm² give centimetres. A draining tank cannot become negative",()=>{
  const a=storage({initial:24,rate:-2,area:8,capacity:27});
  assert.equal(+a.at(0).level,30);assert.equal(+a.at(4).level,20);
  assert.equal(+a.limit,12);assert.equal(+a.at(15).stock,0);
  assert.equal(+a.at(15).spill,0);assert.equal(+a.at(15).change,-24);
  assert.equal(a.when(25),null);
  for(const area of [3,6])assert.equal(+storage({rate:2,area,capacity:20}).at(6).level,120/area);
  assert.equal(storage({initial:3,rate:0,capacity:3}).when(1),null);
  assert.equal(storage({initial:3,rate:2,capacity:3}).knots(8).length,2);
  assert.throws(()=>storage({rate:2,capacity:5,area:0}));
  assert.throws(()=>a.at(-1));
});
