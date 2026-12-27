import test from "node:test";
import assert from "node:assert/strict";
import { realZeros } from "../models/real-zeros.js";
import { schoolPolynomial } from "../models/polynomial.js";
import { checkAnswer } from "../tasks/answer.js";
import { rationalTerm } from "../tasks/quotient.js";

test("The denominator guard counts distinct real zeros, including repeated roots",()=>{
  for(const [text,n] of [["5",0],["-x^2-1",0],["(x²+1)^3",0],["x^4-2x^2+1",2],
    ["(x-1)^6*(x+2)^2*(3x+1)",3],["(x^2-2)^3*(x^2+1)",2],["(x+2)^4*(x-1)^2*(x^2-2)^2",4],
    ["(x²-2x+2)^3",0],["x³-x-1",1],["x^12-1",2],["x^9",1],["x^3-3x",3]]){
    assert.equal(realZeros(schoolPolynomial(text)),n,text);
  }
  assert.throws(()=>realZeros(schoolPolynomial("0")));
});
test("A rational answer must be defined on every required input before cross multiplication",()=>{
  const derivative=rationalTerm("s","Steigung","-10x/(1+x^2)^2");
  const check=text=>checkAnswer(derivative,text);
  for(const text of ["-10x/(1+x²)^2","-10*x/(1+x²)²","(-5*2x)/(x^4+2x²+1)","(10x)/(-(1+x²)^2)",
    "((-10x*(1+x^2))/((x*x+1)^3))"])assert.equal(check(text).state,"ok",text);
  for(const s of ["10x/(x²+1)^2","-10/(1+x²)^2","-10x/(1+x²)"])assert.equal(check(s).state,"retry");
  assert.match(check("(-10x*(x²-2)^2)/((1+x²)^2*(x²-2)^2)").message,/Nullstelle/);
  assert.notEqual(check("-10*x/1+x²").state,"ok");
  assert.notEqual(check("-10x/(1+x²)(1+x²)").state,"ok");
  const simple=rationalTerm("q","Quotient","x+1",{exclude:[1]});
  assert.equal(checkAnswer(simple,"(x²-1)/(x-1)").state,"ok");
  assert.equal(checkAnswer(simple,"(x²+x)/x").state,"retry");
});
