import test from "node:test";
import assert from "node:assert/strict";
import { equalProduct } from "../models/product-balance.js";
import { Fraction as Q } from "../core/numbers.js";

test("Equalising factors terminates, preserves sums and proves both inequalities",()=>{
  const sum=xs=>xs.reduce((a,b)=>a.add(b));
  const product=xs=>xs.reduce((a,b)=>a.mul(b));
  for(let n=1;n<=12;n++){
    for(const sign of [-1,1]){
      const count=sign===1?n:n+1;
      const a=new Q(count+sign,count);
      const eq=equalProduct([1,...Array(count).fill(a)]);
      assert.ok(eq.mean.equals(new Q(count+1+sign,count+1)));
      assert.equal(eq.steps.length,count);
      for(const s of eq.steps){
        assert.ok(sum(s.before).equals(sum(s.after)));
        assert.ok(product(s.before).sub(product(s.after)).n<0n);
        const pair=s.before[s.small].mul(s.before[s.large]);
        assert.ok(pair.add(s.change).equals(s.after[s.small].mul(s.after[s.large])));
      }
    }
  }
  assert.equal(equalProduct([2,2,2]).steps.length,0);
  assert.throws(()=>equalProduct([0,2]));assert.throws(()=>equalProduct([]));
});
