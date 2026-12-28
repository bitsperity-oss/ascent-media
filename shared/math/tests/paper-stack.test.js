import {test} from "node:test";
import assert from "node:assert/strict";
import {paperStack,detail} from "../models/paper-stack.js";
import {Fraction as Q} from "../core/numbers.js";
import {ten} from "../models/decades.js";
import {integerPower} from "../models/powers.js";
import {readingWindow} from "../models/reading-window.js";

test("Thickness, page count, power and physical unit share one scale",()=>{
  const pile=paperStack(100,10);
  assert.equal(pile.pages,200);
  assert.equal(pile.thickness.toString(),"1/10000");
  assert.ok(pile.stack(300).equals(new Q(3,100)));
  for(let level=0;level<=12;level++){
    const field=detail(pile,level);
    assert.ok(field.seen.equals(ten(4-level)));
    assert.ok(field.fraction.equals(ten(level-4)));
    assert.ok(field.span.equals(integerPower(10,-level)));
    assert.ok(field.seen.mul(field.fraction).equals(1));
    assert.ok(field.fill.mul(field.span).equals(pile.height));
  }
  assert.throws(()=>paperStack(1.5,50));
  assert.throws(()=>paperStack(0,10));
  assert.throws(()=>paperStack(2,-1));
  assert.throws(()=>detail(pile,4.1));
  assert.throws(()=>pile.stack(-4));
});
test("A reading rounded to whole millimetres sets bounds on the mean and preserves half-up endpoints",()=>{
  for(const n of [10,40,50,80,100,200])for(let h=1;h<=32;h++){
    const stack=paperStack(n,h);
    const band=stack.averageBand();
    assert.ok(band.has(band.lo));
    assert.ok(!band.has(band.hi));
    const {read}=readingWindow(h);
    for(let i=-65;i<=65;i++){
      const avg=new Q(h*100+i,n*100);
      assert.equal(band.has(avg),read(avg.mul(n)).equals(h));
    }
  }
  const ends=paperStack(100,10).averageBand();
  assert.ok(ends.lo.equals(Q.decimal("0,095")));
  assert.ok(ends.hi.equals(Q.decimal("0,105")));
});
