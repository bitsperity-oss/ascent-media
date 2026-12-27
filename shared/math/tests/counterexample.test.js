import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "../tasks/answer.js";
import { counterexample } from "../tasks/counterexample.js";
test("witness and image are linked and tested exactly on the given domain",()=>{
  const ex=counterexample({actual:x=>x.n?x.add(3).div(x):undefined,claim:()=>3});
  const result=(input,image)=>evaluate(ex.fields,{input,image});
  assert.equal(result("1","4").accepted,true);
  assert.equal(result("-6/7","-5/2").accepted,true);
  assert.equal(result("1.5","3").pending,0);
  assert.equal(result("0","0").pending,0);
  assert.equal(result("2","4").pending,1);
  assert.equal(result("9","1,333333").accepted,false);
  assert.equal(result("9","4/3").accepted,true);
  assert.equal(ex.read({input:"1/0"}),undefined);
});
