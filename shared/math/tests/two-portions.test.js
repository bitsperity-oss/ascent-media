import test from "node:test";
import assert from "node:assert/strict";
import { twoPortions } from "../models/two-portions.js";

test("The second share uses the explicitly named stock, without losing a bean",()=>{
  const plan=fromRest=>twoPortions(24,[1,3],[1,2],{fromRest});
  const a=plan(false),b=plan(true);
  assert.equal(a.first,8);assert.equal(a.base,24);assert.equal(a.next,12);
  assert.equal(a.share.toString(),"5/6");assert.equal(a.rest,4);
  assert.equal(b.first,8);assert.equal(b.base,16);assert.equal(b.next,8);
  assert.equal(b.share.toString(),"2/3");assert.equal(b.rest,8);
  for(const fromRest of [false,true])for(const n of [12,24,36]){
    const p=twoPortions(n,[1,4],[1,3],{fromRest});
    assert.equal(p.used+p.rest,n);
    assert.equal(p.next*3,fromRest?n-p.first:n);
    assert.ok(p.share.mul(n).equals(p.used));
  }
  assert.throws(()=>twoPortions(24,[1,4],[1,3]));
  assert.throws(()=>twoPortions(5,[1,4],[1,3],{fromRest:true}));
  assert.throws(()=>twoPortions(12,[3,4],[1,3],{fromRest:false}));
});
