import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { endpointSums,rimGap,drawCells } from "../models/rims.js";

test("Left and right sums are exact. A zero gap for a nonmonotone rate proves no enclosure",()=>{
  const f=x=>x.mul(x),r=endpointSums(f,0,1,4);
  assert.ok(r.left.total.equals(new Q(14,64)));
  assert.ok(r.right.total.equals(new Q(30,64)));
  assert.equal(drawCells(r.right)[1].height,.25);
  for(const [a,b] of [[0,2],[-1,4],[-3,0],[-1,1]]){
    const d=rimGap(b-a,a*a,b*b);
    for(const n of [1,3,7,32])assert.ok(d.difference(n).equals(endpointSums(f,a,b,n).difference));
  }
  const bad=endpointSums(f,-1,1,1);
  assert.ok(bad.gap.equals(0)&&bad.left.total.equals(2));
  assert.throws(()=>endpointSums(f,0,1,0));
});
test("A strict error tolerance handles exact equality, decreasing rates and flat rates",()=>{
  const g=rimGap(4,1,6);
  assert.equal(g.firstBelow(.2),101n);
  assert.ok(g.difference(100n).equals(new Q(1,5)));
  assert.ok(g.difference(101n).sub(new Q(1,5)).n<0n);
  assert.equal(rimGap(4,6,1).firstBelow(.2),101n);
  assert.equal(rimGap(4,1,1).firstBelow(.2),1n);
  assert.throws(()=>g.firstBelow(0));assert.throws(()=>g.difference(0));
});
