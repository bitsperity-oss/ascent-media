import test from "node:test";
import assert from "node:assert/strict";
import { divisor,period,hits,factors,remainders } from "../models/groups.js";
test("Every clock pair from the brook has exactly the displayed first joint strike",()=>{
  for(let a=2;a<=6;a++)for(let b=2;b<=6;b++){
    const first=period(a,b);
    assert.ok(first<=36);
    assert.equal(first*divisor(a,b),a*b);
    for(let i=1;i<=first;i++){
      const s=hits(a,b,i);
      assert.equal(s.left&&s.right,i===first);
    }
    assert.equal(hits(a,b,first+0.12).last,first);
  }
  assert.equal(period(12,18),36);
  assert.throws(()=>period(2,0),RangeError);
});
test("factor multiplicities and a chain of strictly smaller remainders",()=>{
  assert.deepEqual(factors(1),[]);
  assert.deepEqual(factors(24),[2,2,2,3]);
  for(let a=1;a<80;a++){
    assert.equal(factors(a).reduce((x,y)=>x*y,1),a);
    for(let b=1;b<40;b++){
      const rows=remainders(a,b);
      for(const row of rows){
        assert.ok(row.r>=0&&row.r<row.b);
        assert.equal(row.a,row.q*row.b+row.r);
        assert.equal(divisor(row.a,row.b),divisor(a,b));
      }
      assert.equal(rows.at(-1).b,divisor(a,b));
    }
  }
});
