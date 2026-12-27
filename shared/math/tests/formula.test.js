import test from "node:test";
import assert from "node:assert/strict";
import { expression } from "../tasks/formula.js";
import { checkAnswer } from "../tasks/answer.js";
import { formula } from "../core/formula.js";
import { OutsideGrammar } from "../core/expression.js";

test("accept equivalent rearrangements on the declared domain only",()=>{
  const question=expression("h","Höhe","V/G",{subject:"h",symbols:["V","G"],nonzero:["G"]});
  const state=s=>checkAnswer(question,s).state;
  for(const s of ["h=V:G","V * G^(-1)","V/(G+G)*2","2V/(2G) = h","(V+G)/G-1","V/G"])
    assert.equal(state(s),"ok",s);
  for(const s of ["V*G","G+V","0","2V/G"])assert.equal(state(s),"retry",s);
  for(const s of ["G/V","(V/G)*(V/V)","h=V/(V+G)","v/g"])assert.equal(state(s),"unsupported",s);
  for(const s of ["V/0","V/(G-G)","V/2G","V/","h="])assert.equal(state(s),"syntax",s);
});
test("binomial products compare all coefficients and limit untrusted expansion",()=>{
  const p=s=>formula(s,{symbols:["a","b","c"]});
  assert.equal(p("(a+b)²"),p("a²+2ab+b²"));
  assert.equal(p("(a-b)*(a+b)"),p("a²-b²"));
  assert.notEqual(p("(a+b)²"),p("a²+b²"));
  assert.throws(()=>p("((a+b+c)^12)^12"),OutsideGrammar);
  assert.throws(()=>p("0^0"));
  assert.throws(()=>p("a^(1/2)"));
});
