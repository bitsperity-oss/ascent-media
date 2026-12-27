import test from "node:test";
import assert from "node:assert/strict";
import { levelCurve } from "../models/level-curve.js";
import { Fraction } from "../core/numbers.js";

test("Fractional rates, limits and the point of the cone stay on the stock curve",()=>{
  for(const [capacity,rate,H] of [[8,1,3],[64,2,8],[9,4,4],[new Fraction(27,2),"1.25",5]]){
    const {cap,end,at,until}=levelCurve({capacity,rate,H});
    assert.equal(end,cap/Number(rate));
    assert.deepEqual(until(end)[0],[0,0]);
    assert.deepEqual(until(end).at(-1),[end,H*10]);
    for(const [t,h] of until(end*.75,192)){
      assert.ok(Math.abs(at(t).cm-h)<1e-10);
      assert.ok(Math.abs(at(t).litres-Number(rate)*t)<1e-10);
    }
    assert.throws(()=>at(end+.1));
    assert.throws(()=>until(-1));
  }
  assert.deepEqual(levelCurve({capacity:64,rate:2,H:8}).at(13.5),{t:13.5,u:.75,cm:60,litres:27});
});
