import { test } from "node:test";
import assert from "node:assert/strict";
import { checkAnswer } from "../tasks/answer.js";
import { equation,affineRow } from "../tasks/equation.js";
test("compare a complete affine equation up to rearrangement and scaling",()=>{
  const question=equation("seed","Summe","3x + 7y = 23");
  const check=text=>checkAnswer(question,text).state;
  for(const text of ["7y + 3x=23","x=(23-7y)/3","-46=-6x-14y","23-3x=7y","1,5x + 3,5y = 11,5"])
    assert.equal(check(text),"ok",text);
  for(const text of ["x+y=5","3x+7y=24","3=3","9+7y=23","x=3","7x+3y=23"])
    assert.equal(check(text),"retry",text);
  for(const text of ["x+","5=x+y=5","3xy=23","=0","x^2 + y=23","3(x+7y/3=23)","3x+7(y=23)"])
    assert.equal(check(text),"syntax",text);
  assert.equal(check("23/x=y"),"unsupported");
  assert.deepEqual(affineRow("x+2y=7-z",["x","y","z"]).map(String),["1","2","1","7"]);
});
