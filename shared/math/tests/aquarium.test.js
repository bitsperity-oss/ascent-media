import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { aquarium } from "../models/aquarium.js";

test("Innenhöhe, Fassungsvermögen und offener Rand bleiben getrennt",()=>{
  const a=aquarium(10,10,10,1);
  assert.deepEqual(a.outside.map(n=>n.number()),[12,12,11]);
  assert.ok(a.material.equals(584));
  assert.ok(a.litres.equals(1));
  assert.ok(a.level(new Q(1,1000)).equals(new Q(1,100)));
  assert.ok(a.level(0).equals(0));
  assert.ok(a.level(1).equals(10));
  assert.throws(()=>a.level(new Q(1001,1000)),RangeError);
  const b=aquarium(20,15,10,.5);
  assert.ok(b.volume.equals(3000));
  assert.ok(b.litres.equals(3));
  assert.ok(b.level(new Q(3,2)).equals(5));
  assert.ok(aquarium(100,100,100).litres.equals(1000));
  for(const args of [[1,-1,1],[1,1,1,-1],[0,2,2]])assert.throws(()=>aquarium(...args),RangeError);
});
