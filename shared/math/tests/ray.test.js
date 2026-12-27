import test from "node:test";
import assert from "node:assert/strict";
import { ray } from "../tasks/ray.js";
import { linear } from "../models/linear.js";
import { checkAnswer } from "../tasks/answer.js";

test("isolated unknown on either side with exact bound, inclusion and direction",()=>{
  const question=ray("s","solution",linear("12-2x","≥","4").solution);
  const state=s=>checkAnswer(question,s).state;
  for(const s of ["x≤4","4>=x","x <= 8/2","4,00 ≥ x"])assert.equal(state(s),"ok");
  for(const s of ["x<4","4≤x","x ≤ 5"])assert.equal(state(s),"retry");
  for(const s of ["12-2x ≥ 4","x ≤ x","x=>4","≤ 4"])assert.equal(state(s),"syntax");
});
