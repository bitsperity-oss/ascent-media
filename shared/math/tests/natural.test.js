import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer } from "../tasks/answer.js";
import { primeProduct,whole } from "../tasks/natural.js";
test("prime powers are a multiset, units and composites do not count",()=>{
  const question=primeProduct("f","Zerlege",12);
  for(const s of ["2 · 2 · 3","3×2^2","2²*3"])assert.equal(checkAnswer(question,s).state,"ok");
  for(const s of ["2 · 6","12","1*2*2*3","2^0*2²*3","2·2·5"])assert.equal(checkAnswer(question,s).state,"retry");
});
test("whole-number selections preserve exact arithmetic and reject nonanswers",()=>{
  assert.equal(whole("3/2"),null);
  assert.equal(whole("160/4",2,40),40);
  assert.equal(whole("160/4",2,39),null);
  assert.equal(whole(""),null);
  assert.equal(whole("1/0"),null);
});
