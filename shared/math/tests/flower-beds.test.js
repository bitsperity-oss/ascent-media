import test from "node:test";
import assert from "node:assert/strict";
import { flowerBeds } from "../models/flower-beds.js";

test("The smaller bed may carry a larger, equal or smaller area of flowers",()=>{
  const results=new Map();
  for(let a=1;a<=12;a++)for(let b=1;b<=7;b++){
    const c=flowerBeds(a,b);
    assert.equal(c.left*3,2*c.first.unit.number());
    assert.equal(c.right*5,3*c.last.unit.number());
    assert.equal(c.smaller,a*3<b*5);
    if(!c.smaller)continue;
    const sign=Math.sign(c.difference);
    results.set(sign,(results.get(sign)??0)+1);
  }
  for(const sign of [-1,0,1])assert.ok(results.get(sign)>=2);
  assert.equal(flowerBeds(8,5).difference,1);
  assert.equal(flowerBeds(4,4).difference,-4);
  assert.equal(flowerBeds(3,2).difference,0);
  assert.throws(()=>flowerBeds(13,1));
});
