import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { integerPower as pow,exponent } from "../models/powers.js";

test("Integer powers preserve all three laws across zero for every nonzero rational base",()=>{
  for(const a of [2,-2,new Q(3,5),new Q(1,2),1]){
    for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
      assert.ok(pow(a,i).mul(pow(a,j)).equals(pow(a,i+j)));
      assert.ok(pow(a,i).div(pow(a,j)).equals(pow(a,i-j)));
      assert.ok(pow(pow(a,i),j).equals(pow(a,i*j)));
    }
  }
  for(const e of [0,-1])assert.throws(()=>pow(0,e));
  assert.ok(pow(0,5).equals(0));assert.throws(()=>pow(2,1.5));
});
test("A fixed positive base admits rational powers without rounding intermediate exponents",()=>{
  const {value}=exponent(2).raised(exponent(3)).times(exponent(1,2)).over(exponent(3));
  assert.equal(String(value),"7/2");
  assert.ok(exponent(-3,4).raised(exponent(4)).value.equals(-3));
  assert.ok(exponent(1,3).times(exponent(2,3)).value.equals(1));
  assert.throws(()=>exponent(1,0));
});
