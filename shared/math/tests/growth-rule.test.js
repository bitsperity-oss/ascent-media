import test from "node:test";
import assert from "node:assert/strict";
import { growthRule,fitsGrowth } from "../core/growth-rule.js";
import { growthTerm } from "../tasks/growth-rule.js";
import { checkAnswer } from "../tasks/answer.js";

test("An exponential answer can use another time unit, reciprocal base, or integer offset",()=>{
  const question=growthTerm("a","A(t)","t",{a:6,q:2,period:3});
  for(const s of ["6*2^(t/3)","A(t) = 6 · 2^(t : 3)","6×8^(t/9)","6*(1/2)^(-t/3)","3*2^(t/3+1)","(3+3)*2^(t/3)","12/2*2^((2*t)/6)"]){
    assert.equal(checkAnswer(question,s).state,"ok",s);
  }
  for(const s of ["6*2^t","8*2^(t/3)","6*2^(t/3)+1","6*2^t/3","6+2^(t/3)","6*2^(t*t/3)","3+3*2^(t/3)","6*2^(t/3)+t","6*1.2599^t","6*2^(t/3)^0","6*(-2)^(t/3)","6*(2/0)^(t/3)","6*2^(t/3)+()","6*2^(t/3) − 1/0","6*2^(t/3))*2","6*2^(t/3) + 1 4"]){
    assert.notEqual(checkAnswer(question,s).state,"ok",s);
  }
});
test("A signed amplitude and an offset keep their separate roles",()=>{
  assert.equal(fitsGrowth(growthRule("12*0,5^n+2","n"),{a:12,q:.5,b:2}),true);
  assert.equal(fitsGrowth(growthRule("-2*(1/2)^t+4"),{a:-2,q:.5,b:4}),true);
  assert.equal(fitsGrowth(growthRule("-2*2^(-t)+4"),{a:-2,q:2,b:4}),false);
  assert.equal(fitsGrowth(growthRule("2^t"),{a:1,q:2}),true);
  assert.throws(()=>growthRule("6*2^(t+129)"));
});
