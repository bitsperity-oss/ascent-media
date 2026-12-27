import test from "node:test";
import assert from "node:assert/strict";
import { readSet,solutionSet } from "../tasks/sets.js";
import { checkAnswer } from "../tasks/answer.js";

test("solution sets distinguish zero, the empty set and the domain",()=>{
  const domain=solutionSet("r","L",{kind:"all"});
  for(const input of ["Q","ℚ","alle","L = Grundmenge"])assert.equal(checkAnswer(domain,input).state,"ok");
  assert.equal(checkAnswer(domain,"ℝ").state,"retry");
  const empty=solutionSet("s","L",[]);
  for(const input of ["∅","{}","leer","keine Lösung"])assert.equal(checkAnswer(empty,input).state,"ok");
  for(const input of ["0","{0}"])assert.equal(checkAnswer(empty,input).state,"retry");
  const mixed=solutionSet("m","L",["-3/2",1,2]);
  assert.equal(checkAnswer(mixed,"{2; −1,5; 1; 2/2}").state,"ok");
  assert.equal(checkAnswer(mixed,"{1;2}").state,"retry");
  assert.throws(()=>readSet("{1;2"));
  assert.throws(()=>readSet("{2;;1}"));
  assert.deepEqual(readSet("1,2"),{kind:"finite",values:["6/5"]});
});
