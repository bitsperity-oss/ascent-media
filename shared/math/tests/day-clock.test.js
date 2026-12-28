import test from "node:test";
import assert from "node:assert/strict";
import { clockText } from "../view/day-clock.js";
test("Time uses sixty minutes per hour including midnight",()=>{
  assert.equal(clockText(14*60+38+37),"15:15");
  assert.equal(clockText(1439),"23:59");
  assert.equal(clockText(1440),"00:00");
  assert.equal(clockText(1447),"00:07");
  assert.throws(()=>clockText(1.6));
});
