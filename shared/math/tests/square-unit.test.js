import test from "node:test";
import assert from "node:assert/strict";
import { convert } from "../core/units.js";
import { Fraction } from "../core/numbers.js";
import { areas } from "../scenes/square-unit.js";

test("Flächen · jeder Nachbarschritt ist 10 mal 10, auch bei Ar und Hektar",()=>{
  for(const [i,s] of areas.entries()){
    if(i===0)continue;
    assert.ok(convert(1,s,areas[i-1]).equals(100));
    assert.ok(convert(1,areas[i-1],s).equals(new Fraction(1,100)));
  }
  assert.ok(convert(Fraction.decimal("0,06"),"km²","m²").equals(60000));
  assert.ok(convert(1,"km²","mm²").equals(1000000000000));
  assert.throws(()=>convert(1,"m²","m"),RangeError);
});
