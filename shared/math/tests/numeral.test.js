import assert from "node:assert/strict";
import test from "node:test";
import { readDigits,numeral } from "../tasks/numeral.js";
import { checkAnswer } from "../tasks/answer.js";

test("An inventory code preserves places and accepts only exact groups of three",()=>{
  const question=numeral("stock","Eintrag","1002000000040");
  for(const joiner of [""," "," "," "," "]){
    assert.equal(checkAnswer(question,["1","002","000","000","040"].join(joiner)).state,"ok");
  }
  for(const raw of ["1002 000 000 040","1 2 000 000 040","100200000040","1002000000040+0","01002000000040"])
    assert.equal(checkAnswer(question,raw).state,"retry");
  assert.equal(readDigits("002",5),"002");
  assert.equal(readDigits("105",5),undefined);
  assert.throws(()=>numeral("a","Zahl",102,{base:2}));
  assert.throws(()=>readDigits("333",1));
});
