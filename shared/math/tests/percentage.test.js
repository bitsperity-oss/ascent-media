import test from "node:test";
import assert from "node:assert/strict";
import { percentage } from "../view/percentage.js";
import { Fraction as Q } from "../core/numbers.js";
test("A tiny binomial tail remains possible even when its denominator does not fit a float",()=>{
  const big=10n**400n;
  assert.equal(percentage(new Q(0)),"= 0 %");
  assert.equal(percentage(new Q(1)),"= 100 %");
  assert.equal(percentage(new Q(1,big)),"< 0,000001 %");
  assert.equal(percentage(new Q(big-1n,big)),"> 99,999999 %");
  assert.equal(percentage(new Q(1,200000000)),"≈ 0,000001 %");
  assert.equal(percentage(new Q(3,8)),"= 37,5 %");
  assert.equal(percentage(new Q(2,3)),"≈ 66,666667 %");
  assert.throws(()=>percentage(new Q(-2,3)));
});
