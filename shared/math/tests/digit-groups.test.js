import test from "node:test";
import assert from "node:assert/strict";
import { digitGroups } from "../models/digit-groups.js";

test("End digit and digit sum tests include zero, repeated nines and two-digit digit sums",()=>{
  for(let n=0;n<=10000;n++){
    const {sum,nines,fits}=digitGroups(n);
    assert.ok(Number.isInteger(nines));
    assert.equal(9*nines+sum,n);
    for(const [d,yes] of Object.entries(fits))assert.equal(yes,n%Number(d)===0);
  }
  assert.equal(digitGroups(9999).sum,36);
  assert.throws(()=>digitGroups(-6));
});
