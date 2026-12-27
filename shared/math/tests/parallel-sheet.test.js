import assert from "node:assert/strict";
import test from "node:test";
import { fill } from "../models/sheet.js";
import { filling } from "../models/iteration.js";
import { fixed } from "../models/roots.js";

test("Parallel copies preserve two distinct rules even when the first two observations coincide",()=>{
  const models=[filling(100,.1),filling(100,.5,{logistic:true})];
  const B=fill("=B2 + 10%*(100-B2)",20,5,"B2");
  const C=fill("=C2*(1,5-C2/200)",20,5,"C2");
  assert.ok(B.rule.matches("0.9x+10"));
  assert.ok(C.rule.matches("x+0.5x(1-x/100)"));
  assert.ok(!C.rule.matches("0.9x+10"));
  for(const [j,book] of [B,C].entries())for(let i=1;i<=5;i++)
    assert.ok(book.rows[i].value.equals(models[j].exact(book.rows[i-1].value)));
  assert.equal(C.rows[2].formula,"=C3*(1,5-C3/200)");
  assert.deepEqual([B,C].map(b=>b.rows.map(r=>fixed(r.value,2))),[
    ["20,00","28,00","35,20","41,68","47,51","52,76"],
    ["20,00","28,00","38,08","49,87","62,37","74,10"]
  ]);
  assert.throws(()=>fill("=C$2+8",20,5,"C2"));
  assert.throws(()=>fill("=B2+8",20,5,"C2"));
});
