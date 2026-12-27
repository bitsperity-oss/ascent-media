import test from "node:test";
import assert from "node:assert/strict";
import { spaceLine } from "../models/space-line.js";
import { lineFamily,readFamily,readParametric } from "../tasks/line-family.js";
import { checkAnswer } from "../tasks/answer.js";

test("Parametric coordinates work in the plane and in higher dimensions",()=>{
  const row=readParametric("(3-t | t/2)",2);
  assert.deepEqual(row.A.map(String),["3","0"]);
  assert.deepEqual(row.u.map(String),["-1","1/2"]);
  assert.deepEqual(readParametric("2s|0|1|s/2",4,"s").u.map(String),["2","0","0","1/2"]);
  assert.throws(()=>readParametric("(1|2|3)",2),SyntaxError);
  assert.throws(()=>readParametric("t|t²",2),SyntaxError);
  assert.throws(()=>readParametric("t",0),RangeError);
});
test("Equal solution lines allow transfer, reversal and scaling without sampling",()=>{
  const answer=lineFamily("path","g",spaceLine([4,0,5],[-1,1,-1]));
  for(const s of ["(4−t | t | 5−t)","t | 4-t | 1+t","(1+t/2) | (3−t/2) | (2+t/2)",
    "[4+2t; -2t; 5+2t]","0,5+t|3,5-t|1,5+t"])
    assert.equal(checkAnswer(answer,s).state,"ok");
  for(const s of ["(4|0|5)","4-t|t|5+t","3-t|t|5-t","4-t²|t²|5-t²","4−t | t | 5−t+1/1000000000",
    "4−t|t","(4|0|5)+t","1/t|t|0","4-t|s|5-t"])
    assert.notEqual(checkAnswer(answer,s).state,"ok");
  assert.deepEqual(readFamily("(2s | 1 | -3s)","s").u.map(String),["2","0","-3"]);
});
