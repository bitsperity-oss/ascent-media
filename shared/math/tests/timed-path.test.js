import test from "node:test";
import assert from "node:assert/strict";
import { timedPath } from "../tasks/timed-path.js";
import { lineFamily } from "../tasks/line-family.js";
import { spaceLine } from "../models/space-line.js";
import { axialReflection } from "../models/axial-reflection.js";
import { checkAnswer } from "../tasks/answer.js";

test("A reflected trajectory preserves the clock as well as its supporting line",()=>{
  const g=spaceLine([1,0,3],[1,2,-1]),r=axialReflection(2).line(g);
  const a=timedPath("a","flight",r),b=lineFamily("b","image",r);
  for(const s of ["1+2t|4t|2t-3","2+t|2+2t|t-2","1-t|-2t|-t-3"]){
    assert.equal(checkAnswer(b,s).state,"ok");
    assert.equal(checkAnswer(a,s).state,"retry");
  }
  assert.equal(checkAnswer(a,"(1 + t | t + t | −(3 − t))").state,"ok");
  assert.notEqual(checkAnswer(a,"(1 + t | 2t | −3 + t²)").state,"ok");
});
