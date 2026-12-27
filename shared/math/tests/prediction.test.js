import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { binomialLaw } from "../models/bernoulli.js";
import { prediction,coverage } from "../models/prediction.js";

test("inclusive probabilities, discrete overshoot and a known tie",()=>{
  const law=binomialLaw(8,.5),b=prediction(law,.9);
  assert.deepEqual(b.steps.map(s=>s.k),[4,3,5,2,6]);
  assert.equal(String(b.last.mass),"119/128");
  assert.equal(String(b.before.mass),"105/128");
  assert.equal(String(b.last.left),"9/256");
  assert.ok(b.last.left.equals(b.last.right));
  assert.equal(prediction(law,new Q(105,128)).last.hi,5);
  assert.throws(()=>coverage(law,4,3),RangeError);
  assert.throws(()=>prediction(law,0),RangeError);
});
test("each step includes a largest remaining binomial mass and brackets the target",()=>{
  for(const p of [0,.15,.5,.75,.9,1])for(const n of [0,1,7,12,32]){
    const law=binomialLaw(n,p),b=prediction(law,.95);
    let sum=new Q(0),j=0;
    for(const s of b.steps){
      sum=sum.add(law.groups[s.k].mass);
      assert.equal(s.hi-s.lo, j++);
      assert.ok(s.mass.equals(sum));
      assert.ok(s.mass.add(s.left).add(s.right).equals(1));
      for(const row of law.groups)if(!s.inside(row.k))
        assert.ok(row.mass.sub(law.groups[s.k].mass).n<=0n);
    }
    assert.ok(b.last.enough);
    assert.ok(!b.before?.enough);
  }
  const b=prediction(binomialLaw(10,.8),.95);
  assert.equal(b.last.lo,6);
  assert.equal(b.last.hi,10);
  assert.equal(b.last.mass.number(),.9672065024);
  assert.equal(b.before.mass.number(),.8791261184);
});
