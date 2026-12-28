import test from "node:test";
import assert from "node:assert/strict";
import { Fraction } from "../core/numbers.js";
import { overflowRun } from "../models/overflow-run.js";
import { overflowValues } from "../view/overflow-values.js";
import { readout } from "../view/readout.js";

test("a clock shown in a formula distinguishes a chosen input from a rounded event",()=>{
  const units={name:"t",unit:"min"};
  assert.equal(readout(2.58,2,units),"t = 2,58 min");
  assert.equal(readout(4-Math.SQRT2,2,units),"t ≈ 2,59 min");
  assert.equal(readout(4+Math.SQRT2,3,units),"t ≈ 5,414 min");
  assert.equal(readout(2.1875,4,{unit:"dm"}),"2,1875 dm");
  assert.equal(readout(0,3,{approximate:true}),"≈ 0");
  assert.equal(readout(-1.125,2),"≈ −1,13");
  assert.throws(()=>readout(NaN),RangeError);
  assert.throws(()=>readout(23,-1),RangeError);
});

test("rational readings round halfway values away from zero without binary projection",()=>{
  assert.equal(readout(Fraction.decimal("5.395"),2),"≈ 5,4");
  assert.equal(readout(Fraction.decimal("-5.395"),2),"≈ −5,4");
  assert.equal(readout(new Fraction(-1,2000),2),"≈ 0");
  assert.equal(readout(new Fraction(9,8),3,{name:"h",unit:"m"}),"h = 1,125 m");
  assert.equal(readout(new Fraction(5,2),0),"≈ 3");
  assert.equal(readout(new Fraction(10n**90n*3n+1n,3),3),"≈ 1"+"0".repeat(90)+",333");
  assert.throws(()=>readout(new Fraction(1,2),1.5),RangeError);
});

test("the two reservoir films show decimal measurements computed from the displayed hundredth of a minute",()=>{
  // Work independently in 1/20000 litre units. The derivative is
  // already exact in hundredths and all integer operations fit here.
  const text=(n,d=200)=>{
    const y=Math.sign(n)*Math.floor(Math.abs(n)/d+.5);
    return (n%d?"≈ ":"")+String(y/100).replace(".",",").replace("-","−");
  };
  for(const initial of [5,6]){
    const run=overflowRun({initial});
    for(let i=0;i<=600;i++){
      const state=overflowValues(run,i/100);
      const free=k=>initial*20000+800*k-k*k;
      const loss=Math.max(0,free(Math.min(400,i))-240000);
      assert.equal(state.free,text(free(i))+" l");
      assert.equal(state.lost,text(loss)+" l");
      assert.equal(state.volume,text(free(i)-loss)+" l");
      assert.equal(state.rate,text(400-i,1)+" l/min");
    }
    const contact=overflowValues(run,run.first);
    assert.equal(contact.volume,"12 l");
    assert.equal(contact.lost,"0 l");
    assert.equal(contact.rate,initial===5?"≈ 1,41 l/min":"2 l/min");
  }
});
