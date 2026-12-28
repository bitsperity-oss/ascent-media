import test from "node:test";
import assert from "node:assert/strict";
import { checkAnswer } from "../tasks/answer.js";
import { writtenFraction,readFraction } from "../tasks/written-fraction.js";

test("Magnitude, lowest terms and a prescribed unit are separate checks",()=>{
  const accepts=(f,s)=>checkAnswer(f,s).state==="ok";
  const form=rules=>writtenFraction("value","Anteil",18,24,rules);
  const a=form({simplest:true}),b=form({denominator:8}),c=form();
  assert.equal(a.answer,"3/4");assert.equal(b.answer,"6/8");
  for(const s of ["03/04","3 / 4","3⁄4","3∕4"]){
    assert.ok(accepts(a,s));assert.ok(!accepts(b,s));assert.ok(accepts(c,s));
  }
  for(const s of ["","0/0","3/0","6/00","3/4/1","1 2/4","3/4x","1/2+1/4","0,75","-3/-4","1".repeat(240)+"/2"])
    assert.equal(readFraction(s),undefined);
  assert.match(checkAnswer(a,"6/8").message,/Teiler/);
  assert.match(checkAnswer(b,"3/4").message,/Nenner 8/);
  assert.ok(accepts(c,"75000000000000000/100000000000000000"));
  assert.ok(!accepts(c,"75000000000000001/100000000000000000"));
  for(let k=1;k<=30;k++){
    const s=3*k+"/"+(4*k);
    assert.ok(accepts(c,s));assert.equal(accepts(a,s),k===1);assert.equal(accepts(b,s),k===2);
  }
  assert.throws(()=>form({denominator:7}));
  assert.throws(()=>form({denominator:8,simplest:true}));
  assert.ok(accepts(writtenFraction("a","Null",0,6,{simplest:true}),"0/1"));
});
