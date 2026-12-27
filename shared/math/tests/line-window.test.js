import test from "node:test";
import assert from "node:assert/strict";
import { spaceLine } from "../models/space-line.js";
import { lineWindow } from "../models/line-window.js";
import { equal3 } from "../models/triple.js";

test("Closed coordinate slabs respect signs, parallel faces and single contacts",()=>{
  const b=[[0,1],[0,2],[0,3]];
  const span=lineWindow(spaceLine([0,2,1],[3,-1,0]),b);
  assert.ok(span.low.equals(0)&&span.high.mul(3).equals(1));
  assert.ok(equal3(span.at(0),[0,2,1]));
  assert.equal(lineWindow(spaceLine([0,0,-1],[1,1,0]),b),null);
  const x=lineWindow(spaceLine([0,0,0],[-1,1,0]),b);
  assert.ok(x.low.equals(x.high)&&x.low.equals(0));
  assert.equal(lineWindow(spaceLine([2,0,0],[1,-1,1]),b),null);
  assert.throws(()=>lineWindow(spaceLine([0,0,0],[1,1,1]),[[2,1],[0,1],[0,1]]));
});
