import { test } from "node:test";
import assert from "node:assert/strict";
import { schoolPyramid,schoolPrism,squarePyramid } from "../models/paper-solid.js";
import { distance } from "../models/plane.js";
test("net boundary segments each find exactly one mate and stay rigid during folding",()=>{
  for(const [make,n,m,hidden] of [[schoolPrism,5,9,["AC"]],[schoolPyramid,4,8,["AD","CD","DE"]]]){
    const {net,view}=make();
    assert.equal(net.pairs.length,n);
    assert.deepEqual(net.pairs.flat().sort(),net.boundary.slice().sort());
    assert.equal(view.all.length,m);assert.deepEqual(view.hidden.sort(),hidden);
    for(const t of [0,.17,.5,.75,1]){
      const {points}=net.at(t);
      for(const k of net.all)assert.ok(Math.abs(distance(points[k[0]],points[k[1]])-net.length(k))<1e-8);
    }
  }
  const {net}=schoolPrism();
  assert.ok(net.meet("AI","CD"));
  assert.equal(net.length("BC"),net.length("AE"));
  assert.ok(!net.meet("BC","AE"));
  const body=squarePyramid(6,4);
  assert.equal(body.O,96);assert.equal(body.V,48);
});
