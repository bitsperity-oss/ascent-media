import assert from "node:assert/strict";
import test from "node:test";
import { rainGauge } from "../models/rain-gauge.js";
import { Fraction } from "../core/numbers.js";

test("Die Marke am geradwandigen Regenmesser passt auch zu einzelnen Millimetern",()=>{
  const direct=rainGauge([10,10]);
  assert.ok(direct.amount(1).equals(10));
  assert.ok(direct.height(50).equals(5));
  assert.ok(direct.reading(8).equals(8));
});

test("Für dieselbe Höhe im Glas kann die Regenhöhe je nach Öffnung verschieden sein",()=>{
  const double=rainGauge([10,10],[20,10]);
  assert.ok(double.reading(8).equals(4));
  assert.ok(double.amount(4).equals(80));
  assert.ok(double.amount("4,5").equals(90));
  for(const tube of [[10,10],[12,7],[20,10]])for(const top of [[10,10],[20,10],[15,9]]){
    const gauge=rainGauge(tube,top);
    for(let i=0;i<41;i++){
      const n=new Fraction(i,3);
      assert.ok(gauge.reading(gauge.height(gauge.amount(n))).equals(n));
    }
  }
  assert.throws(()=>double.amount(-1),RangeError);
});
