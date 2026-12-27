import test from "node:test";
import assert from "node:assert/strict";
import { squareStairs,squareSum } from "../models/square-sum.js";
import { endpointSums } from "../models/rims.js";

test("Sampled areas equal the factored closed form, including one rectangle",()=>{
  assert.equal(String(squareSum(0)), "0");
  assert.throws(()=>squareSum(-1));assert.throws(()=>squareStairs(1,0));
  for(const n of [1,2,3,7,30])for(const b of [1,2,2.5]){
    const steps=endpointSums(x=>x.mul(x),0,b,n),s=squareStairs(b,n);
    assert.ok(steps.left.total.equals(s.lower)&&steps.right.total.equals(s.upper));
    assert.ok(s.lower.sub(s.limit).n<0n&&s.upper.sub(s.limit).n>0n);
    assert.ok(s.gap.mul(n).equals(s.limit.mul(3)));
  }
  const big=10n**55n;
  assert.ok(squareSum(big).sub(squareSum(big-1n)).equals(big*big));
  assert.equal(String(squareStairs(2,big).limit),"8/3");
});
