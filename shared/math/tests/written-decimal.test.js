import test from "node:test";
import assert from "node:assert/strict";
import { writtenDecimal,readDecimal } from "../tasks/written-decimal.js";
import { fractionWindow } from "../models/fraction-window.js";
import { Fraction as Q } from "../core/numbers.js";
import { checkAnswer } from "../tasks/answer.js";

test("A decimal can require a number of places and an open interval",()=>{
  const interval=fractionWindow(new Q(7,10),new Q(71,100));
  const field=writtenDecimal("gap","Punkt","0,705",{places:3,interval});
  const works=v=>checkAnswer(field,v).state==="ok";
  for(let i=0;i<=1000;i++)assert.equal(works((i/1000).toFixed(3)),i>700&&i<710);
  for(const s of ["0,700","0,710","0,7050","7/10","0 705",",705","0,705 : 1","1,0,0",""])assert.ok(!works(s));
  assert.ok(works(" 0,709 "));
  assert.throws(()=>writtenDecimal("gap","Punkt","0,710",{places:3,interval}));
});
test("A comma or point is accepted, without losing written zeroes",()=>{
  assert.equal(readDecimal("−00,300").places,3);
  assert.ok(readDecimal("−00,300").value.equals(new Q(-3,10)));
  const f=writtenDecimal("amount","Menge","0,4");
  assert.equal(checkAnswer(f,"0.400").state,"ok");
  assert.equal(checkAnswer(f,"0,04").state,"retry");
});
