import test from "node:test";
import assert from "node:assert/strict";
import { Fraction } from "../core/numbers.js";
import { portionOf,percentOf,recover,changed,difference } from "../models/percent.js";

test("the frame changes while the subset stays fixed",()=>{
  assert.equal(String(percentOf(12,48)),"25");
  assert.equal(String(percentOf(12,24)),"50");
  assert.equal(String(portionOf(50,80)),"40");
  assert.equal(String(changed(50,-80)),"10");
  assert.equal(String(changed(changed(160,-25),25)),"150");
  assert.equal(String(changed(12,-100)),"0");
  assert.equal(String(percentOf(3,2)),"150");
  assert.throws(()=>recover(0,0));
  assert.throws(()=>percentOf(0,0));
  for(let base=1;base<70;base++)for(const p of [1,5,20,75,120,new Fraction(100,3)]){
    const value=portionOf(base,p);
    assert.ok(percentOf(value,base).equals(p));
    assert.ok(recover(value,p).equals(base));
  }
});
test("percentage points remain meaningful for a zero starting share",()=>{
  assert.deepEqual(difference(40,50),{points:new Fraction(10),relative:new Fraction(25)});
  assert.equal(String(difference(50,40).relative),"-20");
  assert.equal(difference(0,10).relative,null);
  assert.ok(difference(0,10).points.equals(10));
});
