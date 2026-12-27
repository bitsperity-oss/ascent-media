import test from "node:test";
import assert from "node:assert/strict";
import { trigSum } from "../core/trig-sum.js";
import { trigTerm } from "../tasks/trig-sum.js";
import { checkAnswer } from "../tasks/answer.js";

test("Trig terms preserve exact coefficients, powers and the unit circle relation",()=>{
  const t=trigTerm("p","f′","12x²−4x+cos x");
  for(const x of ["4x(3x-1)+cos(x)","12*x^2-4*x+COS x","12x²-4x+cos(x)*(sin(x)^2+cos(x)^2)"])
    assert.equal(checkAnswer(t,x).state,"ok");
  for(const x of ["12x²-4x+sin x","12x²-4x+cos(x)+0.00000000001","12x²-4x+1","cos^2(x)","12x²-4x+ϰ","12x²-4x+cos(2x)","12x²-4x+cos(x)sin(x)/sin(x)"])
    assert.notEqual(checkAnswer(t,x).state,"ok");
  assert.equal(trigSum("cos(x)^12"),trigSum("(1-sin(x)^2)^6"));
  assert.equal(trigSum("sin(x)*cos(x)"),trigSum("cos x · sin x"));
  assert.throws(()=>trigSum("sin x²"));
  assert.throws(()=>trigSum("sin(x)/x"));
});
