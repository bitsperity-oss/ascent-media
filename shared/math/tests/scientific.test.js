import test from "node:test";
import assert from "node:assert/strict";
import { scientific } from "../tasks/scientific.js";
import { checkAnswer } from "../tasks/answer.js";

test("Scientific answers require both the right value and normalized coefficient",()=>{
  const length=scientific("l","Länge","0.000042");
  for(const entry of ["4,2 · 10⁻⁵","4.20e-5","4,2 × 10 ^ (−5)","4,2*10^-5"])
    assert.equal(checkAnswer(length,entry).state,"ok");
  assert.match(checkAnswer(length,"42E-6").message,/Wert stimmt/);
  assert.match(checkAnswer(length,"4,2E5").message,/Vorzeichen/);
  for(const entry of ["42","0","4,2E-5 m","4,2*10^(-5","0E-5","4.2E-1 0"])
    assert.equal(checkAnswer(length,entry).state,"syntax");
  const mm=scientific("d","Länge","84000000",{unit:"mm",shift:3});
  assert.equal(checkAnswer(mm,"8.4 · 10¹⁰").state,"ok");
  assert.match(checkAnswer(mm,"8,4E7").message,/Ausgangseinheit/);
});
