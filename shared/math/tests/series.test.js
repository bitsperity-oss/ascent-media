import { test } from "node:test";
import assert from "node:assert/strict";
import { Fraction as F } from "../core/numbers.js";
import { geometric,progression,sigma } from "../models/series.js";

test("direct terms, recurrence and finite sums agree for either index origin",()=>{
  for(const origin of [-2,0,1])for(const q of [-3,new F(-1,2),0,new F(1,2),1,new F(3,2),3]){
    for(const f of [geometric,progression]){
      const row=f(new F(5,3),q,origin);
      let value=row.first;
      for(let i=0;i<13;i++){
        assert.ok(row.term(origin+i).equals(value));
        assert.ok(row.sum(i).equals(sigma(origin,origin+i-1,row.term)));
        value=row.next(value);
      }
      assert.throws(()=>row.term(origin-1));
      assert.throws(()=>row.sum(-1));
    }
  }
});
test("length and final index are not interchangeable",()=>{
  assert.equal(String(progression(8,4).term(5)),"28");
  assert.equal(String(geometric(8,new F(3,2)).term(5)),"243/4");
  assert.equal(String(progression(3,2,1).sum(10)),"120");
  assert.equal(String(geometric(40,new F(1,2),1).sum(4)),"75");
  assert.throws(()=>sigma(.5,4,x=>x));
  assert.throws(()=>geometric(2,2).term(11000));
});
