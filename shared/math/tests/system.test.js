import { test } from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { solvePair,sectionOfLine,slopeForm,lineThrough,residual,combineRows } from "../models/system.js";

test("two points determine one row, including a vertical one",()=>{
  const r=lineThrough([-1,2],[3,8]),s=slopeForm(r);
  assert.ok(s.m.equals(new Q(3,2))&&s.offset.equals(new Q(7,2)));
  assert.equal(slopeForm(lineThrough([3,5],[3,-4])),null);
  assert.throws(()=>lineThrough([3,5],[3,5]));
});
test("same, parallel, degenerate and crossing equations",()=>{
  const a=[-2,1,1],p=solvePair(a,[1,1,5]);
  assert.equal(p.kind,"point");
  assert.ok(p.x.equals(new Q(4,3))&&p.y.equals(new Q(11,3)));
  assert.equal(solvePair(a,[-2,1,3]).kind,"empty");
  assert.equal(solvePair(a,[4,-2,-2]).kind,"line");
  assert.equal(solvePair([1,0,1],[1,0,2]).kind,"empty");
  assert.equal(solvePair([0,0,0],[0,0,0]).kind,"plane");
  assert.equal(solvePair([0,0,0],a).kind,"line");
  assert.equal(solvePair([0,0,1],a).kind,"empty");
});
test("replacing one row by its sum with a multiple of the other preserves the common solution",()=>{
  for(let i=-6;i<=6;i++)for(let j=-5;j<=6;j++){
    const a=[i,2,4],b=[1,j,5],r=solvePair(a,b);
    const t=solvePair(a,combineRows(a,b,i-1));
    assert.equal(r.kind,t.kind);
    if(r.kind==="point"){
      assert.deepEqual(t,r);
      for(const row of [a,b])assert.ok(residual(row,t.x,t.y).equals(0));
    }
  }
});
test("visible straight lines end at the viewport boundary",()=>{
  const g={x0:-2,x1:3,y0:0,y1:4};
  assert.deepEqual(sectionOfLine([1,0,1],g),[[1,0],[1,4]]);
  assert.deepEqual(sectionOfLine([0,1,5],g),[]);
  assert.deepEqual(sectionOfLine([1,1,2],g),[[-2,4],[2,0]]);
  assert.deepEqual(sectionOfLine([1,1,22],g),[]);
});
