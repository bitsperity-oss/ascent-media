import { copyRule,fill } from "../models/sheet.js";
import { ledger } from "../models/balance.js";
import assert from "node:assert/strict";
import test from "node:test";

test("a copied relative formula tracks the correct balance without repeated rounding",()=>{
  const expected=ledger({initial:200,rate:3,deposit:10,periods:7});
  for(const code of ["=B2*1,03+10","b2 + b2*3% + 10","=10+$B2*103/100","=B2(1+0.03)+10"]){
    const {rule,rows}=fill(code,200,7);
    assert.ok(rule.matches("x*1.03+10"));
    for(const [i,r] of expected.entries())assert.ok(r.value.equals(rows[i+1].value));
    assert.match(rows[5].formula,/B6/);
  }
  assert.equal(copyRule("=C11+C11/5","C11").at(14),"=C25+C25/5");
  assert.equal(copyRule("B2+16").matches("x*1.03+10"),false);
  assert.equal(copyRule("B2+16").next(200).number(),216);
});
test("reject self-references and expressions outside this sheet",()=>{
  for(const raw of ["","216","B3*2","B$2+10","B2+x","B2/0","B2+foo()","B2^12","=B2+B20","=B2;","=A2+B2"]){
    assert.throws(()=>fill(raw,200,8),raw);
  }
});
