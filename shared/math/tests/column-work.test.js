import test from "node:test";
import assert from "node:assert/strict";
import { columnWork } from "../models/column-work.js";
import { stock } from "../models/place-value.js";

test("Each carried or borrowed place conserves value, including chains through zeros",()=>{
  for(const a of [0,1,7,19,99,178,225,403,672,999,10000,50001]){
    for(const b of [0,1,7,8,19,58,98,178,225,478,999,1795]){
      for(const op of ["+","−"]){
        if(op==="−"&&a<b)continue;
        const {answer,start,steps}=columnWork(a,op,b);
        let expected=op==="+"?a+b:a;
        assert.equal(stock(start),expected);
        for(const {changes,after,place,digit} of steps){
          for(const trade of changes){
            assert.equal(stock(trade.before),expected);
            assert.equal(stock(trade.after),expected);
            assert.equal(trade.after[trade.level]-trade.before[trade.level],trade.open?10:-10);
          }
          if(op==="−")expected-=Math.floor(b/(10**place))%10*10**place;
          assert.equal(stock(after),expected);
          assert.equal(digit,Math.floor(answer/10**place)%10);
        }
      }
    }
  }
  assert.deepEqual(columnWork(403,"−",178).steps[0].ready,[13,9,3]);
  assert.deepEqual(columnWork(178,"+",225).steps[1].after,[3,0,4]);
  assert.throws(()=>columnWork(1,"−",2));
  assert.throws(()=>columnWork(12,"·",2));
});
