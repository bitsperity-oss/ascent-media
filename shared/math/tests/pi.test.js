import test from "node:test";
import assert from "node:assert/strict";
import { piTerm } from "../tasks/pi.js";
import { checkAnswer } from "../tasks/answer.js";

test("Circle measures accept equivalent exact expressions with keyboard pi, not approximations",()=>{
  const area=piTerm("area","Oberfläche","28π");
  for(const s of ["2 · pi · 2² + 2pi · 2 · 5","(2*4+20)π","28PI","28,0π"])assert.equal(checkAnswer(area,s).state,"ok");
  for(const s of ["28","28*pi²","28*3.141592653589793","28/pi","28p+1"])assert.notEqual(checkAnswer(area,s).state,"ok");
});
