import test from "node:test";
import assert from "node:assert/strict";
import { rootRule } from "../tasks/root-rule.js";
import { checkAnswer } from "../tasks/answer.js";

test("Equivalent root branches keep the sign, the endpoint, the direction and the scale",()=>{
  const task=rootRule("x","x","y","2-√(y-1)");
  const state=t=>checkAnswer(task,t).state;
  for(const s of ["2 − sqrt(y − 1)","(4 - Wurzel(4y-4))/2","-√(y+1-2)+2","2-0,1√(100(y−1))"])
    assert.equal(state(s),"ok",s);
  for(const s of ["2+√(y-1)","2-√(1-y)","2-√(y)-1","1-√(y-1)","2-√(2y-2)"])assert.equal(state(s),"retry",s);
  for(const s of ["√(y","√(y-1)√y","√(y²-1)","sqrt", "√y+§","sqrt(y-1)/0","√y+y","1/√y","2-√(x-1)"])
    assert.ok(["unsupported","syntax"].includes(state(s)),s);
});
