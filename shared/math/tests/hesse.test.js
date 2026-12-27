import test from "node:test";
import assert from "node:assert/strict";
import { hesseEquation } from "../tasks/hesse.js";
import { spacePlane } from "../models/space-plane.js";
import { checkAnswer } from "../tasks/answer.js";
import { rationalLength } from "../models/rational-length.js";

test("A rational norm is exact even beyond integer display precision",()=>{
  assert.ok(rationalLength([0,0,0]).equals(0));
  assert.equal(String(rationalLength(["3/7",0,"4/7"])),"5/7");
  assert.equal(rationalLength([1,"100000000000000000",0]),null);
});

test("A Hesse equation distinguishes the correct plane from its correct normalisation",()=>{
  const E=spacePlane([2,-1,2,6]);
  const a=hesseEquation("h","H",E),b=hesseEquation("h","H",E,{oriented:true});
  for(const s of ["(2x−y+2z)/3=2","2x/3-y/3+2z/3-2=0","2=(2x-y+2z)/3","(6-2x+y-2z)/3=0"])
    assert.equal(checkAnswer(a,s).state,"ok");
  assert.match(checkAnswer(a,"2x-y+2z=6").message,/Länge eins/);
  assert.match(checkAnswer(a,"(2x-y+2z)/3=6").message,/feste Wert/);
  assert.match(checkAnswer(b,"(6-2x+y-2z)/3=0").message,/Orientierung/);
  assert.throws(()=>hesseEquation("h","H",spacePlane([1,0,1,2])));
});
