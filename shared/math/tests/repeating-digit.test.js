import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction as Q} from "../core/numbers.js";
import {repeatingDigit} from "../models/repeating-digit.js";
import {decimalDivision} from "../models/decimal-division.js";

test("Every digit, including the two finite endpoints, agrees with long division after reduction",()=>{
  for(const whole of [0,1,7])for(let n=0;n<100;n++)for(let d=0;d<=9;d++){
    const prefix=String(n).padStart(2,"0");
    const q=repeatingDigit(d,whole,prefix);
    const {value}=q;
    const div=decimalDivision(Number(value.n),Number(value.d));
    if(!d||d===9){
      assert.equal(q.cycle,null);
      assert.equal(div.period,"");
      assert.ok(value.equals(new Q(whole*100+n+(d===9?1:0),100)));
    }else{
      assert.equal(div.integer.answer,whole);
      assert.equal(div.period,String(d));
      for(let i=0;i<8;i++)assert.equal(div.at(i).digit,i<2?+prefix[i]:d);
      const step=decimalDivision(d,9).at(42);
      assert.deepEqual(q.cycle,{available:+step.available,taken:+step.taken,rest:step.rest});
    }
    for(const k of [0,1,2,7]){
      const cut=q.stop(k);
      assert.equal(cut.leftoverTicks,BigInt(d));
      assert.ok(cut.piece.mul(9).add(cut.leftover).equals(q.value.mul(9)));
    }
  }
});

test("The physical cut falls short by one residual group however fine the scale",()=>{
  const q=repeatingDigit(6);
  assert.equal(q.value.toString(),"2/3");
  assert.equal(q.stop(3).ticks,666n);
  assert.equal(q.stop(3).leftoverTicks,6n);
  assert.equal(q.stop(3).piece.toString(),"333/500");
  assert.equal(q.stop(3).leftover.toString(),"3/500");
  assert.equal(repeatingDigit(6,0,"1").value.toString(),"1/6");
  assert.equal(repeatingDigit(6,0,"16").value.toString(),"1/6");
  assert.equal(repeatingDigit(9,1,"99").value.toString(),"2");
  assert.equal(repeatingDigit(9).value.toString(),"1");
  assert.equal(repeatingDigit(9).stop(720).leftoverTicks,9n);
  assert.equal(repeatingDigit(0).stop(0).ticks,0n);
  assert.ok(repeatingDigit(7,1).value.equals(new Q(16,9)));
  for(const [d,n,p] of [[-1],[10],[.5],[1,-1],[9,0,9],[8,0,"0.1"],[2,2,"0".repeat(81)]]){
    assert.throws(()=>repeatingDigit(d,n,p));
  }
  for(const k of [-1,.5,4097])assert.throws(()=>q.stop(k));
});
