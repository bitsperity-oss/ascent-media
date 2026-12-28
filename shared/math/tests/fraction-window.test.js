import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { fractionWindow } from "../models/fraction-window.js";
import { betweenFractions } from "../tasks/between-fractions.js";
import { checkAnswer } from "../tasks/answer.js";

test("A construction between neighbours accepts every interior fraction",()=>{
  const gap=fractionWindow(new Q(3,5),new Q(4,5));
  const field=betweenFractions("mid",gap);
  for(const s of ["7/10","70/100","13/20","3/4","60000000000000001/100000000000000000"])
    assert.equal(checkAnswer(field,s).state,"ok");
  for(const s of ["6/10","80/100","3/5","2/4","1/1","0/0","3/0","0,7","59999999999999999/100000000000000000"])
    assert.equal(checkAnswer(field,s).state,"retry");
  assert.throws(()=>fractionWindow(1,1));
  assert.throws(()=>fractionWindow(2,1));
});
test("Refinement still works after two endpoints round to the same pixel",()=>{
  let w=fractionWindow(new Q(2,3),new Q(3,4));
  assert.ok(w.midpoint.equals(new Q(17,24)));
  for(let k=0;k<110;k++){
    assert.ok(w.inside(w.midpoint));
    assert.ok(w.position(w.midpoint).equals(new Q(1,2)));
    assert.ok(!w.inside(w.left)&&!w.inside(w.right));
    w=fractionWindow(w.left,w.midpoint);
  }
  assert.equal(w.left.number(),w.right.number());
  assert.ok(w.inside(w.midpoint));
});
