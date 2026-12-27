import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer } from "../tasks/answer.js";
import { polynomialWith } from "../tasks/polynomial.js";

test("Polynomial conditions are independent of syntax and enforce all constraints",()=>{
  const question=polynomialWith("p","f",{lead:1,degree:5,zeros:[[-1,2],[3,3]],values:[[0,-27]]});
  for(const s of ["(x + 1)^2 * (x - 3)^3","f(x)=x^5-7x^4+10x^3+18x^2-27x-27"])
    assert.equal(checkAnswer(question,s).state,"ok");
  for(const s of ["0","(x+1)(x-3)³","-(x+1)²(x-3)³","(x+1)²(x-3)³(x²+1)","(x-1)²(x-3)³","1/(x+1)"])
    assert.notEqual(checkAnswer(question,s).state,"ok");
});
