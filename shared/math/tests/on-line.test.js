import test from "node:test";
import assert from "node:assert/strict";
import { onLine } from "../tasks/on-line.js";
import { checkAnswer } from "../tasks/answer.js";

test("An arbitrary, visible second point can define a line through an anchor",()=>{
  const grid={x0:0,x1:24,y0:0,y1:24};
  const item=onLine("f","P",[3,-4,-20],{apart:[0,5],grid});
  for(const s of ["4|8","11|13,25","1/3|21/4"])assert.equal(checkAnswer(item,s).state,"ok");
  for(const s of ["0|5","40|35","1|5,74"])assert.equal(checkAnswer(item,s).state,"retry");
});
