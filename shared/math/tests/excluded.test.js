import { test } from "node:test";
import assert from "node:assert/strict";
import { excluded } from "../tasks/excluded.js";
import { checkAnswer } from "../tasks/answer.js";
test("exclusions retain signs and are checked separately from solving",()=>{
  const question=excluded("e","Sperrwerte",[-2,1]);
  for(const s of ["{1;-2}","x≠1; x≠−2","x != -4/2;1","1;-2"])
    assert.equal(checkAnswer(question,s).state,"ok");
  for(const s of ["leer","x ≠ 1","x≠2;1","alle","x≠1≠-2"])
    assert.notEqual(checkAnswer(question,s).state,"ok");
});
