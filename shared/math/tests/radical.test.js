import { test } from "node:test";
import assert from "node:assert/strict";
import { radical } from "../tasks/radical.js";
import { checkAnswer } from "../tasks/answer.js";
import { Fraction as Q } from "../core/numbers.js";
test("compare a single radical exactly, then check the simplified form",()=>{
  const question=radical("n","√72",6,2);
  const a=s=>checkAnswer(question,s);
  for(const s of ["6√2","6 * sqrt(2)","6·Wurzel(2)","12√2 / 2","(3+3)√2"])
    assert.equal(a(s).state,"ok",s);
  for(const s of ["√72","3√8","2 * sqrt(18)"])assert.match(a(s).message,/Wert stimmt/);
  for(const s of ["-6√2","8,485281","6√(-2)","√(2)*6","6 + √2","6√2/0","(3)+(3)√2","*√72"])
    assert.notEqual(a(s).state,"ok",s);
  const b=radical("b","halbe Wurzel",new Q(-1,2),3);
  assert.equal(checkAnswer(b,"-√3/2").state,"ok");
  assert.equal(checkAnswer(b,"0,5√3").state,"retry");
  assert.equal(checkAnswer(radical("t","√49",7,1),"7").state,"ok");
});
