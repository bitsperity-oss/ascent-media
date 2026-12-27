import test from "node:test";
import assert from "node:assert/strict";
import { normalized,metricLength,ten,superscript } from "../models/decades.js";
import { Fraction } from "../core/numbers.js";
test("Changing unit or exponent never requires a floating point logarithm",()=>{
  for(const [text,exp,k,mm] of [["0,000073",-5,"7,3","0,073"],["84000000",7,"8,4","84000000000"],
      ["1000",3,"1","1000000"],["−001,250",-0,"−1,25","−1250"],[".00001",-5,"1","0,01"]]){
    const q=normalized(text);
    assert.equal(q.exponent,exp||0);
    assert.equal(q.coefficient,k);assert.equal(q.plain(3),mm);
    assert.ok(Fraction.decimal(k).mul(ten(exp)).equals(q.value));
    assert.ok(Fraction.decimal(q.plain(3)).equals(q.value.mul(1000)));
  }
  assert.throws(()=>normalized("0,0"));
  assert.equal(superscript(-12),"⁻¹²");
});
test("A fixed one-fifth scale bar remains commensurate over eight changes of scale",()=>{
  const units=["4 km","400 m","40 m","4 m","40 cm","4 cm","4 mm","400 µm","40 µm"];
  for(const [i,s] of units.entries())assert.equal(metricLength(4,3-i),s);
  for(let n=-30;n<30;n++)assert.ok(ten(n+1).div(ten(n)).equals(10));
});
