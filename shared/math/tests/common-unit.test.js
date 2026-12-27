import test from "node:test";
import assert from "node:assert/strict";
import { commonUnit } from "../tasks/common-unit.js";
import { evaluate } from "../tasks/answer.js";

test("the two numerators follow the chosen unit, not just its least common multiple",()=>{
  const questions=commonUnit([3,4],[1,6]);
  const check=(d,a,b)=>evaluate(questions,{d:String(d),left:String(a),right:String(b)});
  assert.equal(check(12,9,2).accepted,true);
  assert.equal(check(24,18,4).accepted,true);
  assert.equal(check(24,9,2).pending,1);
  assert.equal(check(6,4,1).pending,0);
  assert.equal(check(0,0,0).pending,0);
});
