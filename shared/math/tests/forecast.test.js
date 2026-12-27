import test from "node:test";
import assert from "node:assert/strict";
import { firstPair,approachLimit } from "../models/forecast.js";
test("Forecasts share the observed pair, never read the held-out value",()=>{
  for(const [x,y] of [[8,12],[10,20],[10,10],[80,60]]){
    const f=firstPair(x,y);
    for(const g of [f.linear,f.geometric]){
      assert.equal(g(0),x);assert.equal(g(1),y);
    }
    assert.equal(f.linearNext.number(),f.linear(2));
    assert.equal(f.geometricNext.number(),f.geometric(2));
  }
  assert.throws(()=>firstPair(0,8));
  assert.equal(firstPair(8,12).linearNext.number(),16);
  assert.equal(firstPair(8,12).geometricNext.number(),18);
});
test("A fixed share of remaining space predicts day three with exact fractions",()=>{
  const f=approachLimit(8,12,15);
  assert.deepEqual([f.limit,f.gap,f.factor,f.share,f.next].map(String),["24","16","3/4","1/4","69/4"]);
  assert.deepEqual([0,1,2,3].map(f.value),[8,12,15,17.25]);
  for(const values of [[8,12,16],[8,12,18],[8,7,6.5],[8,12,11]])assert.throws(()=>approachLimit(...values));
});
