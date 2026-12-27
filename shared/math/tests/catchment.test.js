import test from "node:test";
import assert from "node:assert/strict";
import { catchment,cuboidTank } from "../models/catchment.js";
test("rainfall, delivery, overflow and inventory stay separate",()=>{
  assert.equal(catchment({depth:1,area:1}).gross.number(),1);
  const f=depth=>catchment({depth,area:4,loss:25,initial:3});
  assert.equal(f(6).available.number(),21);
  assert.equal(f("5,5").available.toString(),"39/2");
  const day=catchment({depth:8,area:3,loss:25,capacity:16,initial:2});
  assert.deepEqual([day.gross,day.lost,day.inlet,day.overflow,day.available].map(x=>x.number()),[24,6,18,4,16]);
  const snow=catchment({depth:12,area:2.5,loss:20,capacity:25});
  assert.equal(snow.available.number(),24);
  assert.throws(()=>catchment({depth:2,area:1,loss:110}));
  assert.throws(()=>catchment({depth:2,area:1,capacity:3,initial:4}));
});
test("cuboid depth and volume are exact inverses",()=>{
  const tank=cuboidTank(30,20);
  assert.equal(tank.level(6).number(),10);
  for(let i=0;i<21;i++)assert.equal(tank.level(tank.volume(i)).number(),i);
  assert.throws(()=>cuboidTank(12,0));
});
