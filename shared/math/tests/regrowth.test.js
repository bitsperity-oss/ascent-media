import test from "node:test";
import assert from "node:assert/strict";
import { regrowth,openRadius } from "../models/regrowth.js";

test("three rules agree twice and then separate",()=>{
  const {term}=regrowth();
  assert.deepEqual(term(0).map(String),["20","20","20"]);
  assert.deepEqual(term(1).map(String),["30","30","30"]);
  assert.deepEqual(term(2).map(String),["40","45","115/3"]);
  assert.deepEqual(term(3).map(String),["50","135/2","815/18"]);
  assert.equal(term(4)[1].number(),101.25);
  assert.throws(()=>openRadius(term(4)[1].number(),80,100),RangeError);
});
test("the treeline represents exact areas including empty and full",()=>{
  for(let i=0;i<=80;i++){
    const r=openRadius(i,80,105);
    assert.ok(Math.abs((1-(r/105)**2)*80-i)<1e-10);
  }
  assert.equal(openRadius(60,80,105),52.5);
});
