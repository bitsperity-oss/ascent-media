import test from "node:test";
import assert from "node:assert/strict";
import { primitiveTerm,endpointValue } from "../tasks/primitive-term.js";
import { checkAnswer } from "../tasks/answer.js";

test("A primitive is compared modulo additive constants, never variable factors",()=>{
  const q=primitiveTerm("A","F","sin(x)-cos(x)+e^x");
  for(const a of ["sin x - cos x + exp(x)","−cos x + sin x + eˣ + C","e^x+3/7-cos(x)+sin(x)",
    "C + exp(x) - cos(-x) - sin(-x)","e^x+e+sin(x)-cos(x)+sin(1)","cos(0) e^x +sin x - cos x+C²"])
    assert.equal(checkAnswer(q,a).state,"ok",a);
  for(const a of ["sin(x)*C-cos x+e^x","-cos x+sin x+e^x+C*x","sin x - cos x +e^x+x/x",
    "e^x + cos x - sin x","C","e^x + sin(3x) - cos(x)","sin(x+C) - cos x + e^x"])
    assert.notEqual(checkAnswer(q,a).state,"ok",a);
  const a=primitiveTerm("B","F","x³+sin(4x+1)/2");
  assert.equal(checkAnswer(a,"-sin(-1-4x)/2 + 5 + x^3").state,"ok");
  assert.equal(checkAnswer(a,"2sin(4x+1) + x^3").state,"retry");
});
test("Exact endpoint expressions preserve π, e, zero, signed quarter turns and ordinary radians",()=>{
  const a=endpointValue("A","I","e^π+1");
  for(const s of ["exp(pi) + 1","1+e^π","e^(pi/2)*e^(pi/2)+1",
    "-cos(π)+sin(π)+e^π-(-cos(0)+sin(0)+exp(0))","exp(π) - sin(-π/2)"])
    assert.equal(checkAnswer(a,s).state,"ok",s);
  for(const s of ["exp(x)+1","e^π","e^π + C","e^(3,14)+1","24,14","e^π+cos(1)"])
    assert.notEqual(checkAnswer(a,s).state,"ok",s);
  const b=endpointValue("B","I","1+(sin(5)-sin(1))/2");
  assert.equal(checkAnswer(b,"(2+sin(5)+sin(-1))/2").state,"ok");
  assert.equal(checkAnswer(b,"(2+sin(5)+sin(1))/2").state,"retry");
});
