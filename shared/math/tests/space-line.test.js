import test from "node:test";
import assert from "node:assert/strict";
import { spaceLine,through3,relative3 } from "../models/space-line.js";
import { equal3,squared,difference } from "../models/triple.js";

test("Length alone cannot select a continuation or even a line",()=>{
  const g=through3([2,1,5],[5,5,17]);
  const end=g.point("3/2");
  assert.ok(equal3(end,[6.5,7,23]));
  assert.ok(squared(g.u).equals(169));
  assert.ok(g.parameter(end).mul(2).equals(3));
  assert.ok(g.parameter([3.5,3,11]).mul(2).equals(1));
  assert.equal(g.parameter([3.5,7,23]),null);
  for(const q of [[3.5,3,11],[3.5,7,23],end])
    assert.ok(squared(difference(q,g.point(1))).mul(4).equals(169));
  assert.throws(()=>through3(end,end),RangeError);
});
test("A trace may be a point, absent or the whole line",()=>{
  const g=spaceLine([1,2,3],[1,1,1]);
  for(let i=0;i<3;i++){
    const q=g.trace(i);
    assert.ok(q.t.equals(-1-i)&&equal3(q.point,[-i,1-i,2-i]));
  }
  const h=spaceLine([1,2,3],[0,-3,0]);
  assert.equal(h.trace(0).kind,"empty");assert.equal(h.trace(2,3).kind,"line");
  assert.throws(()=>h.trace(3));
});
test("Four configurations, including a geometrical intersection at different times",()=>{
  const g=spaceLine([0,0,0],[1,0,0]);
  for(const [h,kind] of [[spaceLine([1,0,0],[-2,0,0]),"same"],[spaceLine([1,0,1],[2,0,0]),"parallel"],
    [spaceLine([1,0,"1/1000000000000"],[0,1,0]),"skew"]]){
    assert.equal(relative3(g,h).kind,kind);
    assert.equal(relative3(h,g).kind,kind);
  }
  const h=spaceLine([1,-2,0],[0,1,0]),hit=relative3(g,h);
  assert.equal(hit.kind,"point");assert.ok(hit.t.equals(1)&&hit.s.equals(2));
  assert.ok(equal3(hit.point,h.point(hit.s)));
});
