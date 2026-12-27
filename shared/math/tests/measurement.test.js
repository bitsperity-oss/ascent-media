import test from "node:test";
import assert from "node:assert/strict";
import { measurement as value } from "../core/measurement.js";
import { measured } from "../tasks/measurement.js";
import { checkAnswer } from "../tasks/answer.js";

test("Measurements distinguish the angle mode and keep full precision until comparison",()=>{
  assert.equal(value("sin(90°)"),1);
  assert.equal(value("cos(-270)"),0);
  assert.equal(value("sin(π/2)",{mode:"rad"}),1);
  assert.ok(Math.abs(value("arctan(3,74 / 17,61)")-11.990283975961763)<1e-12);
  assert.ok(Math.abs(value("arcsin(0.5) + acos(0,5)")-90)<1e-12);
  assert.equal(value("sqrt(3² + 4²)"),5);
  assert.equal(value("−2² + 2^3"),4);
  assert.equal(value("√(25) - 2(1+1)"),1);
  assert.ok(Math.abs(value("18 sin(12°)")-3.742410434719668)<1e-13);
  assert.equal(value("12°",{angle:true}),12);
  assert.throws(()=>value("cos(12°)",{mode:"rad"}),/Bogenmaß/);
});
test("Invalid and ambiguous dimensions, domains and computations require correction",()=>{
  for(const s of ["sin(30", "1/0","1/cos(90)","0/0","sin(2)°","2,3,4","sqrt(-1)","arcsin(1,1)","tan(270°)",
    "2/3sin(20)","1e4","foo(5)","sin(2)3","2^9999","0^0","0^-2","3".repeat(161),"cos()","(4+3))","√9"])
    assert.throws(()=>value(s),s);
});
test("A measured answer can be a decimal or calculation, never a guess at a domain error",()=>{
  const length=measured("x","Weg",3.742410434719668,{unit:"m",tolerance:.005});
  for(const raw of ["3,74","18 · sin(12°)","18*cos(78)"])assert.equal(checkAnswer(length,raw).state,"ok");
  assert.equal(checkAnswer(length,"3,75").state,"retry");
  assert.equal(checkAnswer(length,"tan(90)").state,"syntax");
  assert.throws(()=>measured("a","Höhe",4,{}));
});
