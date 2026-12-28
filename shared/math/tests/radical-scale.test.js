import assert from "node:assert/strict";
import test from "node:test";
import { radicalScale } from "../models/radical-scale.js";
import { containsRoot } from "../models/roots.js";
import { Fraction } from "../core/numbers.js";

test("Every additional decimal place magnifies precisely one tenth of the previous interval",()=>{
  for(const area of [...Array.from({length:201},(_,i)=>i),999999999,10**9]){
    const rows=radicalScale(area,16);
    if(Number.isInteger(Math.sqrt(area))){
      assert.equal(rows.length,1);assert.ok(rows[0].exact);assert.ok(rows[0].lo.equals(rows[0].hi));continue;
    }
    assert.equal(rows.length,17);
    for(const [i,row] of rows.entries()){
      assert.ok(containsRoot(area,row.lo,row.hi));
      assert.ok(row.width.mul(10n**BigInt(i)).equals(1));
      assert.ok(Fraction.decimal(row.left).equals(row.lo));
      assert.ok(Fraction.decimal(row.right).equals(row.hi));
      assert.equal(Math.floor(row.mark*10),row.digit);
      if(!i)continue;
      const prev=rows[i-1];
      assert.ok(prev.lo.add(prev.width.mul(prev.digit).div(10)).equals(row.lo));
      assert.ok(Math.abs((prev.mark*10-prev.digit)-row.mark)<1e-12);
    }
  }
  assert.equal(radicalScale(2,16).at(-1).left,"1,4142135623730950");
  assert.throws(()=>radicalScale(2,17),RangeError);
});
