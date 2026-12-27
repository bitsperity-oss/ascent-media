import test from "node:test";
import assert from "node:assert/strict";
import { stock } from "../models/stock.js";

test("Stock distinguishes net change, cumulative movement, overflow and unmet demand",()=>{
  const legs=[[2,3],[3,-2]];
  const day=stock(8,legs);
  assert.equal(day.at(2).value,14);
  assert.deepEqual(day.at(5),{value:8,change:0,added:6,removed:6,overflow:0,missing:0,balance:0,total:12});
  const short=stock(8,legs,{max:12});
  assert.equal(short.at(2).overflow,2);
  assert.equal(short.at(5).value,6);
  assert.equal(short.at(5).change,-2);
  const empty=stock(1,[[1,-4],[2,5]],{max:8});
  assert.equal(empty.at(1).missing,3);
  assert.equal(empty.at(2).value,5);
  assert.equal(empty.at(3).overflow,2);
  for(const day of [short,empty])for(let i=0;i<=12;i++){
    const s=day.at(day.end*i/12);
    assert.ok(Math.abs(s.change-(s.balance+s.missing-s.overflow))<1e-12);
  }
  assert.throws(()=>day.at(-.5));
  assert.throws(()=>stock(10,legs,{max:3}));
});
