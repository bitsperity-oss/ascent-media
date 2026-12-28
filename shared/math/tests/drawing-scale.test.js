import test from "node:test";
import assert from "node:assert/strict";
import { Fraction as Q } from "../core/numbers.js";
import { drawingScale } from "../models/drawing-scale.js";

test("Maßstäbe vergleichen dieselben Längeneinheiten in beiden Richtungen",()=>{
  for(const d of [5,50,100,200,1000,2000,5000,75000])for(let n=0;n<200;n++){
    const scale=drawingScale(d),paper=new Q(n,10);
    assert.ok(scale.onPaper(scale.metres(paper)).equals(paper));
    assert.ok(scale.enlarge(2).metres(paper.mul(2)).equals(scale.metres(paper)));
  }
  const plan=drawingScale(2000);
  assert.ok(plan.metres(new Q(11,2)).equals(110));
  assert.ok(plan.onPaper(60).equals(3));
  assert.ok(plan.enlarge(2).denominator.equals(1000));
  assert.throws(()=>drawingScale(0),RangeError);
  assert.throws(()=>plan.enlarge(0),RangeError);
  assert.throws(()=>plan.onPaper(-3),RangeError);
});
