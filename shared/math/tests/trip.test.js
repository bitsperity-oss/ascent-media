import test from "node:test";
import assert from "node:assert/strict";
import { trip } from "../models/trip.js";
import { Fraction as Q } from "../core/numbers.js";

test("Pause und Warten am Ziel werden für die mittlere Geschwindigkeit getrennt",()=>{
  const v=new Q(3,2);
  const route=trip([[20,v],[20,0],[20,v]]);
  assert.ok(route.time.equals(60));
  assert.ok(route.moving.equals(40));
  assert.ok(route.distance.equals(60));
  assert.ok(route.average.equals(1));
  assert.ok(route.kph.equals(new Q(18,5)));
  for(const s of [20,27,39.9])assert.deepEqual(route.at(s),{place:30,state:"resting"});
  assert.deepEqual(route.at(40),{place:30,state:"moving"});
  for(const s of [60,89])assert.deepEqual(route.at(s),{place:60,state:"arrived"});
  assert.throws(()=>route.at(-1),RangeError);
  assert.throws(()=>trip([[0,1]]),RangeError);
  assert.throws(()=>trip([[5,-2]]),RangeError);
  assert.ok(trip([[720,new Q(5,4)]]).kph.equals(new Q(9,2)));
});
