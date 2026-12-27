import test from "node:test";
import assert from "node:assert/strict";
import { fill } from "../models/sheet.js";
import { positiveRule } from "../models/positive-rule.js";
import { heron } from "../models/roots.js";
test("copy reciprocal cell references exactly for Heron's iteration",()=>{
  const answers=heron(7,3,4);
  for(const s of ["=(B2+7/B2)/2","=(B2^2+7)/(2*B2)","=0,5*(7/B2+B2)","=B2/2+3,5/B2"]){
    const sheet=fill(s,3,4,"B2",positiveRule);
    assert.ok(sheet.rule.matches("(x+7/x)/2"));
    for(const [i,row] of sheet.rows.entries())assert.ok(row.value.equals(answers[i].x));
    assert.match(sheet.rows[4].formula,/B5/);
  }
  assert.equal(fill("=B2-1/3",3,2,"B2",positiveRule).rule.matches("(x+7/x)/2"),false);
  for(const wrong of ["=B3+7/B2","=B2/0","=7/(B2-3)","=-B2","=7/B$2"])
    assert.throws(()=>fill(wrong,3,2,"B2",positiveRule));
  assert.throws(()=>fill("=7/B2",0,2,"B2",positiveRule));
});
