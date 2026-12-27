import { test } from "node:test";
import assert from "node:assert/strict";
import { readSurd,sameSurd,surd } from "../core/surd.js";
import { exactRoot } from "../tasks/surd.js";
import { checkAnswer } from "../tasks/answer.js";

test("translated square roots accept equivalent exact values but never their rounded shadows",()=>{
  const question=exactRoot("a","links","1−√2");
  for(const s of ["1-sqrt(2)","(2−√8)/2","−√(2)+1","1 - 2*Wurzel(1/2)","1-√(3-1)"])
    assert.equal(checkAnswer(question,s).state,"ok",s);
  for(const s of ["1+√2","√2-1","1-√3","−0,414213562373095048801688724209698","1-√2+1/1000000000000000000000000000","1-√(-2)","√2+z","√(2+","√(2)-√4","1/2√8"])
    assert.notEqual(checkAnswer(question,s).state,"ok",s);
  assert.throws(()=>readSurd("1-√"),SyntaxError);
  assert.ok(sameSurd(readSurd("−1+√4"),surd(1)));
  assert.ok(sameSurd(readSurd("2−√4"),surd(0)));
  assert.ok(sameSurd(readSurd("2−√4"),readSurd("−3+√9")));
  assert.ok(!sameSurd(readSurd("2−√4"),readSurd("3+√9")));
});
test("squaring preserves both signs, even when rational and radical terms cancel",()=>{
  for(let n=-4;n<=4;n++)for(let m=-4;m<=4;m++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
    const left=surd(a,Math.sign(n),n*n),right=surd(b,Math.sign(m),m*m);
    assert.equal(sameSurd(left,right),a+n===b+m);
  }
});
