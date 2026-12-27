import test from "node:test";
import assert from "node:assert/strict";
import { factored,linearProduct } from "../tasks/factors.js";
import { checkAnswer } from "../tasks/answer.js";

test("require linear factors even if the expanded answer is equivalent",()=>{
  const question=factored("a","Quadrat","x","x^2+8x+16");
  for(const s of ["(4+x)^2","(x + 4)²","(4+x)(x+4)","(-4-x)²","((x+4)·(x+4))","(2x+8)(x+4)/2","(x+4)*-(-x-4)"])
    assert.equal(checkAnswer(question,s).state,"ok",s);
  for(const s of ["x²+8x+16","(x²+8x+16)","(x²+8x+16)*1","(x+4)^2+0","(x-4)^2","(x*x+8x+16)^1"])
    assert.equal(checkAnswer(question,s).state,"retry",s);
  assert.ok(linearProduct("x(x+3)"));
  assert.ok(linearProduct("-(4-x)(4+x)"));
  assert.equal(linearProduct("x*(x²+1)"),false);
  assert.equal(linearProduct("x+(3-x)"),false);
  assert.throws(()=>linearProduct("((x+4)"));
});
