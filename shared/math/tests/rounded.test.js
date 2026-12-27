import test from "node:test";
import assert from "node:assert/strict";
import { rounded } from "../tasks/rounded.js";
import { checkAnswer } from "../tasks/answer.js";

test("A full expression and its rounded result pass, a nearby different bin fails",()=>{
  const q=rounded("t","Zeit","2,92");
  for(const s of ["2,92","2.920","ln(12/5)/0,3","2,91823"])assert.equal(checkAnswer(q,s).state,"ok");
  for(const s of ["2,914","2.93","2.9251"])assert.equal(checkAnswer(q,s).state,"retry");
  assert.equal(checkAnswer(rounded("d","Differenz","-0,005"),"−0,00517").state,"ok");
  assert.throws(()=>rounded("p","Prozent",1));
});
