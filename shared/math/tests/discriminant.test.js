import { test } from "node:test";
import assert from "node:assert/strict";
import { discriminant } from "../models/discriminant.js";
import { Fraction } from "../core/numbers.js";

test("the square-completed equation preserves sign and multiplicity for either opening",()=>{
  assert.throws(()=>discriminant(0,1,1),RangeError);
  const a=discriminant(-2,-2,12);
  assert.deepEqual([a.D,a.h,a.k,a.radiusSquared,a.sum,a.product].map(String),["100","-1/2","25/2","25/4","-1","-6"]);
  for(const s of [-1,1]){
    for(const n of [-1,0,1]){
      const eps=new Fraction(n,10n**28n);
      const eq=discriminant(s,-2*s,eps.add(1).mul(s));
      assert.equal(eq.count,1-n);
      assert.equal(eq.h.number(),1);
      assert.ok(eq.k.equals(eps.mul(s)));
      assert.ok(eq.radiusSquared.equals(eps.mul(-1)));
      for(const x of [-3,0,1,5]){
        const v=eq.a.mul(x*x).add(eq.b.mul(x)).add(eq.c);
        const t=eq.a.mul(2*x).add(eq.b);
        assert.ok(v.mul(4).mul(eq.a).equals(t.mul(t).sub(eq.D)));
      }
    }
  }
});
