import test from "node:test";
import assert from "node:assert/strict";
import { pair,asPoint } from "../models/coordinates.js";
test("Coordinate fields separate components from decimal commas and preserve rational forms",()=>{
  assert.deepEqual(asPoint("(−1,2 | 4/5)"),[-1.2,.8]);
  assert.deepEqual(asPoint("(-2);(3)"),[-2,3]);
  assert.ok(pair("((1+2)/9|0)")[0].mul(3).equals(1));
  assert.equal(asPoint("2,0"),null);
  assert.throws(()=>pair("(1|2|3)"),SyntaxError);
  assert.equal(asPoint("2|4/0"),null);
});
