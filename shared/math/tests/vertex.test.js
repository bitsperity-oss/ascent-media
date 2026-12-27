import test from "node:test";
import assert from "node:assert/strict";
import { asVertex,vertexShape } from "../tasks/vertex.js";
import { checkAnswer } from "../tasks/answer.js";

test("Equivalent graph alone does not demonstrate completing the square",()=>{
  const question=asVertex("s","Scheitel","2x²-8x+6");
  for(const s of ["2(x−2)²−2","2 · (x-2)^2 - 2","-2+2(2-x)^2","(2(x-4/2)²-2)"])
    assert.equal(checkAnswer(question,s).state,"ok",s);
  for(const s of ["2x²−8x+6","2(x-1)(x-3)","2(x²-4x+4)-2","2((x-2)^2-1)","(2x-4)^2/2-2"])
    assert.match(checkAnswer(question,s).message,/Funktion stimmt/,s);
  assert.equal(checkAnswer(question,"2(x-2)^2").state,"retry");
  assert.ok(vertexShape("(x+4)^2"));
  assert.ok(vertexShape("x² + 4"));
  assert.ok(!vertexShape("(x-1)(x+1)"));
});
