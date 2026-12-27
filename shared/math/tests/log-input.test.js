import test from "node:test";
import assert from "node:assert/strict";
import { measurement } from "../core/measurement.js";
import { measured } from "../tasks/measurement.js";
import { checkAnswer } from "../tasks/answer.js";

test("Change of base, log subscripts, negative times and nested calls",()=>{
  const question=measured("t","Zeit",Math.log(2.5)/Math.log(1.3),{tolerance:.005});
  for(const s of ["3,49","ln(10/4)/ln(1,3)","lg(2.5)/lg(1.3)","log_1,3(2,5)","log(1,3; 2,5)","log_((13/10))(5/2)"]){
    assert.equal(checkAnswer(question,s).state,"ok",s);
  }
  assert.equal(measurement("log₂(8)"),3);
  assert.equal(measurement("log2(8)"),3);
  assert.equal(measurement("log_(1/2)(4)"),-2);
  assert.equal(measurement("ln(e)"),1);
  assert.equal(measurement("log(100)"),2);
  assert.ok(Math.abs(measurement("ln(exp(-3.5))")+3.5)<1e-12);
  for(const s of ["1e4","ln(0)","ln(-1)","log_1(42)","log_0(2)","log_(-2)(-8)","log(3;)","ln(1;4)","ln","exp(9999)","log(3;4;5)","log_2(0)","ln(4)/ln(1)","e^999"]){
    assert.throws(()=>measurement(s),s);
  }
});
