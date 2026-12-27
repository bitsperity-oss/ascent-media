import test from "node:test";
import assert from "node:assert/strict";
import { arithmetic,generate } from "../models/progression.js";
import { Fraction } from "../core/numbers.js";
test("recursion and formula agree also for negative and fractional spacing",()=>{
  for(const a of [arithmetic(1,2),arithmetic(2,2),arithmetic(4,-2,0),arithmetic(8,new Fraction(-2,3),-5)]){
    for(const [i,t] of generate(120,a.first,a.next).entries())assert.ok(a.term(a.origin+i).equals(t));
    assert.throws(()=>a.term(a.origin-1));
    assert.throws(()=>a.term(1.5));
  }
  assert.ok(arithmetic(1,2).term(100).equals(199));
  assert.equal(generate(0,0,x=>x+1).length,0);
  assert.throws(()=>generate(1000000000,1,x=>x));
});
