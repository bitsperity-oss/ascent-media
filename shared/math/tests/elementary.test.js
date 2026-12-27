import test from "node:test";
import assert from "node:assert/strict";
import { elementary } from "../core/elementary.js";
import { elementaryTerm } from "../tasks/elementary.js";
import { checkAnswer } from "../tasks/answer.js";

test("Formal exponential powers combine without losing the domain",()=>{
  for(const s of ["exp(x)","eˣ","e^x","e^(x)","e^(x/2)*e^(0,5x)","1/e^(-x)","exp(x+1)/e","e^x+e^x-e^x"])
    assert.equal(elementary(s),elementary("e^x"),s);
  assert.equal(elementary("e^2"),elementary("e*e"));
  assert.equal(elementary("2e⁻ˣ"),elementary("2/eˣ"));
  assert.equal(elementary("50-40e^(-t/5)","t"),elementary("50-40exp(-0,2t)","t"));
  assert.equal(elementary("exp(x²)/exp(x^2)"),elementary("1"));
  assert.notEqual(elementary("1+x"),elementary("exp(x)"));
  assert.notEqual(elementary("e^2*x"),elementary("exp(2x)"));
  assert.notEqual(elementary("e^(-x)"),elementary("e^x"));
  const answer=elementaryTerm("d","Ableitung","(1-x)e^(-x)");
  assert.equal(checkAnswer(answer,"1/exp(x)-x*e^(-x)").state,"ok");
  assert.equal(checkAnswer(answer,"e^(-x)").state,"retry");
});
test("Polynomial arguments and parity are checked before products are collected",()=>{
  const derivative="2x sin(3x+1)+3x^2 cos(3x+1)";
  assert.equal(elementary(derivative),elementary("x*(3*x*cos(-1-3*x)-2sin(-1-3x))"));
  assert.notEqual(elementary(derivative),elementary("2x*sin(1+3x)+x²cos(1+3x)"));
  assert.equal(elementary("-cos x+sin(x)+eˣ"),elementary("exp(x)+sin x-cos(x)"));
});
test("Do not accept cancellation of hidden zeros or ambiguous powers",()=>{
  for(const s of ["x/x*exp(x)","exp(x/x)","1/sin(x)","e^(x","exp()","cos x²","e^x^2","exp(x)+α-α","f(x)","exp(exp(x))","exp(x)^1000","e^t"])
    assert.throws(()=>elementary(s),s);
});
