import assert from "node:assert/strict";
import test from "node:test";
import { readTriple,equal3,multiple,translate,difference,mult,squared,crossProduct,inner,halfWay } from "../models/triple.js";
import { tripleField } from "../tasks/triple.js";
import { checkAnswer } from "../tasks/answer.js";

test("Triples keep the decimal comma, fractions and exact translations through a round trip",()=>{
  const a=readTriple("(1 | 2 | 1)"),b=translate(a,[4,0,2]);
  assert.ok(equal3(b,[5,2,3]));
  assert.ok(equal3(halfWay(a,b),[3,2,2]));
  assert.ok(squared(difference(b,a)).equals(20));
  const field=tripleField("end","Ziel",translate([5,5,17],[3,4,12],"1/2"));
  for(const s of ["(6,5|7|23)","13/2 ; 7 ; 17+6","(6+1/2)|7|(22+1)"])assert.equal(checkAnswer(field,s).state,"ok");
  for(const s of ["6,5,7,23","1|2","6.5|7|23|0","6,5|7|23,000001"])assert.notEqual(checkAnswer(field,s).state,"ok");
});
test("A scalar multiple checks every component. Cross products are orthogonal.",()=>{
  const u=[0,2,-1],v=[1,1,1];
  assert.ok(multiple(u,mult(u,"-1/3")).equals(readTriple("-1/3|0|0")[0]));
  assert.ok(multiple(u,[0,0,0]).equals(0));
  assert.equal(multiple(u,[1,2,-1]),null);
  assert.throws(()=>multiple([0,0,0],v));
  const n=crossProduct(u,v);
  assert.ok(inner(n,u).equals(0)&&inner(n,v).equals(0));
  assert.ok(equal3(n,[3,-1,-2]));
});
