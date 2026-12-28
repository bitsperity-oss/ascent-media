import test from "node:test";
import assert from "node:assert/strict";
import { waterShape } from "../models/water-shape.js";
import { cuboidTank } from "../models/catchment.js";

test("Vom Quadratmeter zum Glas bleibt die Wassermenge auch zwischen den Messpunkten gleich",()=>{
  const shape=waterShape([100,100],[10,5],1000);
  for(let i=0;i<=500;i++){
    const {width,depth,level}=shape.at(i/500);
    assert.ok(Math.abs(width*depth*level-1000)<1e-10);
  }
  assert.equal(shape.at(0).level,.1);
  assert.equal(shape.at(1).level,20);
  assert.equal(cuboidTank(10,5).level(1).number(),20);
  assert.throws(()=>shape.at(-1),RangeError);
  assert.throws(()=>waterShape([1,0],[1,1],1),RangeError);
});
