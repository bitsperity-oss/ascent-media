import { preimageLine } from "../tasks/preimage-line.js";
import { vectorMap } from "../models/vector-map.js";
import { checkAnswer } from "../tasks/answer.js";
import test from "node:test";
import assert from "node:assert/strict";

test("A parametrised fibre must be complete, for every real parameter",()=>{
  const T=vectorMap([[1,2],[2,4]]);
  const f=preimageLine("path","g",T,[3,6]);
  for(const s of ["(3−2t | t)","1−4t | 1+2t","3+t|-t/2","(3−t) | (t/2)","−1−t/3 | 2+t/6"])
    assert.equal(checkAnswer(f,s).state,"ok");
  for(const s of ["1|1","3−2t|−t","3−2t|t+1","3−2t²|t²","3−2t|t+1/1000000000000","3|t−t","3−2s|s","3−2t|t|1"])
    assert.notEqual(checkAnswer(f,s).state,"ok");
  assert.throws(()=>preimageLine("f","g",T,[3,5]),RangeError);
  assert.throws(()=>preimageLine("f","g",vectorMap([[0,0]]),[0]),RangeError);
  assert.throws(()=>preimageLine("f","g",vectorMap([[1,0],[0,1]]),[1,1]),RangeError);
  const g=preimageLine("f","g",vectorMap([[1,0,0],[0,1,0]]),[1,-1],{variable:"s"});
  assert.equal(checkAnswer(g,"1|-1|2s+1").state,"ok");
});
