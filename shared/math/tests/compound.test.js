import test from "node:test";
import assert from "node:assert/strict";
import { compoundYear,yearDigits } from "../models/compound.js";

test("Each increment uses the latest base, including a decreasing model",()=>{
  for(const n of [1,2,4,12,365])for(const rate of [-.7,0,1,1.5]){
    const f=compoundYear(n,rate,3);
    for(let i=0;i<n;i++){
      const {value,next}=f.at(i);
      assert.ok(Math.abs(value+next-f.at(i+1).value)<2e-14);
    }
    assert.equal(f.at(0).value,3);assert.equal(f.at(n).next,null);
    assert.throws(()=>f.at(n+.1));assert.throws(()=>f.at(-1));assert.throws(()=>f.at(.5));
  }
  assert.throws(()=>compoundYear(0));assert.throws(()=>compoundYear(3,-3));
  assert.ok(Math.abs(compoundYear(1e14).final-Math.E)<2e-14);
});
test("Exact whole powers give decimal rounding and outward enclosures",()=>{
  assert.deepEqual(yearDigits(1,2),{lower:"2,00",upper:"4,00",rounded:"2,00"});
  assert.equal(yearDigits(2,1).rounded,"2,3");
  assert.deepEqual([10,100,10000].map(n=>yearDigits(n).rounded),["2,5937","2,7048","2,7181"]);
  for(const n of [2,3,7,17,100,3000]){
    const {lower,upper}=yearDigits(n,9),f=compoundYear(n);
    const read=s=>Number(s.replace(",","."));
    assert.ok(read(lower)<=f.final+1e-14&&f.final<Math.E);
    assert.ok(read(upper)>=f.final*(1+1/n)-1e-14&&Math.E<read(upper));
    assert.ok(f.final<compoundYear(n+1).final);
  }
  assert.throws(()=>yearDigits(1e6));assert.throws(()=>yearDigits(1,4.2));
});
