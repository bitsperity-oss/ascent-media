import assert from "node:assert/strict";
import test from "node:test";
import { places,stock,exchange,borrow } from "../models/place-value.js";

test("Writing and re-bundling preserve the harvest, including internal zeros",()=>{
  for(const base of [2,3,4,5,6,7,8,9,10])for(const n of [0,1,base-1,base,base**2+1,103,6205,1002000000040,Number.MAX_SAFE_INTEGER]){
    const digits=places(n,base);
    assert.equal(digits.slice().reverse().join(""),n.toString(base));
    assert.equal(stock(digits,base),n);
    assert.equal(stock(places(n,base,16),base),n);
  }
  const inBag=exchange([10,9,0],0);
  assert.deepEqual(inBag,[0,10,0]);
  assert.deepEqual(exchange(inBag,1),[0,0,1]);
  assert.deepEqual(exchange([5,4],0,5),[0,5]);
  assert.deepEqual(borrow([3,0,4],0),[[3,0,4],[3,10,3],[13,9,3]]);
  assert.deepEqual(borrow([1,0,0,1],0,2).at(-1),[3,1,1,0]);
  assert.throws(()=>borrow([0,0],0));
  assert.throws(()=>exchange([3,9],0));
  assert.throws(()=>exchange([9,0],0,10,true));
  assert.throws(()=>stock([3,,1]));
  assert.throws(()=>stock([3,Number.MAX_SAFE_INTEGER]));
  assert.throws(()=>places(-1));
  assert.throws(()=>places(10,1));
});
