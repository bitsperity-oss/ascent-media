import test from "node:test";
import assert from "node:assert/strict";
import { atLeastOne } from "../models/at-least-one.js";
import { Fraction } from "../core/numbers.js";

test("At least one hit uses closed, exact thresholds in count and probability",()=>{
  const t=atLeastOne(.95);
  for(const [p,n] of [[.5,5],[.2,14],[.01,299],[1,1]]){
    const r=t.count(p);assert.equal(r.value,n);assert.ok(r.at.enough&&!r.before.enough);
  }
  assert.equal(t.grid(10).value,26);
  assert.equal(t.grid(10,10000).value,2589);
  const u=atLeastOne(new Fraction(117,125));
  assert.equal(u.count(.6).value,3);
  assert.ok(u.grid(3).at.miss.equals(u.limit));
  for(let n=1;n<10;n++){
    const r=t.grid(n,31);
    assert.ok(!r.before.enough&&r.at.enough);
    assert.ok(r.at.hit.add(r.at.miss).equals(1));
  }
});
test("Empty experiment and impossible finite targets have distinct answers",()=>{
  assert.equal(atLeastOne(0).count(0).value,0);
  assert.equal(atLeastOne(0).grid(0).before,null);
  assert.equal(atLeastOne(.1).grid(0),null);
  assert.equal(atLeastOne(.95).count(0),null);
  assert.equal(atLeastOne(1).count(.99),null);
  assert.equal(atLeastOne(1).count(1).value,1);
  assert.throws(()=>atLeastOne(2));
  assert.throws(()=>atLeastOne(.99).grid(2,0));
  assert.throws(()=>atLeastOne(.99).count(.001),/Suchbereich/);
});
