import test from "node:test";
import assert from "node:assert/strict";
import { stream,currents } from "../models/streams.js";

test("A common time partition preserves each integral and separates net from gross",()=>{
  const a=stream([0,1,2],[1,4]),b=stream([0,.5,2],[3,1]);
  const result=currents([a,2],[b,-1]);
  assert.deepEqual(result.net.edges.map(String),["0","1/2","1","2"]);
  assert.deepEqual(result.net.cells.map(c=>String(c.height)),["-1","1","7"]);
  assert.ok(result.parts[0].signed.equals(a.signed.mul(2)));
  assert.ok(result.parts[1].signed.equals(b.signed.mul(-1)));
  assert.ok(result.net.signed.equals(7));assert.ok(result.net.motion.equals(8));
  assert.ok(result.gross.equals(13));
  assert.ok(result.inward.equals(10));assert.ok(result.outward.equals(3));
});
test("Time reversal and simultaneous cancellation answer different questions",()=>{
  const a=stream([0,2,5],[4,-2]);
  assert.ok(a.signed.equals(2));assert.ok(a.motion.equals(14));
  const b=currents([stream([0,1],[6])],[stream([0,1],[4]),-1]);
  assert.ok(b.net.signed.equals(2)&&b.net.motion.equals(2)&&b.gross.equals(10));
  assert.throws(()=>currents([a],[b.net]));assert.throws(()=>stream([0,0],[1]));
});
