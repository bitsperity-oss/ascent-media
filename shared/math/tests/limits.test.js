import test from "node:test";
import assert from "node:assert/strict";
import { band,inverseTail } from "../models/limits.js";
import { Fraction as Q } from "../core/numbers.js";

test("An epsilon band is open at either boundary",()=>{
  const b=band(2,.1);
  assert.deepEqual([1.9,1.91,2,2.1,2.18].map(b.side),[-1,0,0,1,1]);
  assert.throws(()=>band(0,0));
  assert.throws(()=>inverseTail(3,-1));
});
test("A reciprocal tail starts strictly beyond an integral boundary",()=>{
  assert.equal(inverseTail(1,.01),101n);
  assert.equal(inverseTail(3,.3),11n);
  assert.equal(inverseTail(3,"0.300000000000000000001"),10n);
  for(const a of [-7,0,1,6])for(let i=1;i<=70;i++){
    const b=band(0,new Q(i,37)),n=inverseTail(a,b.r);
    assert.equal(b.side(new Q(a,n)),0);
    if(n>1n)assert.notEqual(b.side(new Q(a,n-1n)),0);
  }
});
