import test from "node:test";
import assert from "node:assert/strict";
import { longDivision } from "../models/long-division.js";

test("Every quotient digit accounts for the complete prefix and a smaller remainder",()=>{
  for(const d of [1,2,7,10,19,24,51,100,3901,Number.MAX_SAFE_INTEGER]){
    for(const n of [0,1,7,24,99,2457,2957,1248,30001,1000000,Number.MAX_SAFE_INTEGER]){
      const {steps,answer,rest,input}=longDivision(n,d);
      assert.equal(answer,Number(BigInt(n)/BigInt(d)));
      assert.equal(rest,Number(BigInt(n)%BigInt(d)));
      assert.equal(steps.length,String(answer).length);
      let q=0;
      for(const row of steps){
        const {carried,index,next,available,taken,digit,rest}=row;
        assert.equal(available,carried*10+next);
        assert.equal(available,taken+rest);
        assert.ok(rest>=0&&rest<d);
        q=q*10+digit;
        assert.equal(Number(input.slice(0,index+1).join("")),d*q+rest);
      }
    }
  }
  assert.deepEqual(longDivision(2457,24).steps.map(s=>s.digit),[1,0,2]);
  assert.deepEqual(longDivision(2957,24).steps.map(s=>s.available),[29,55,77]);
  for(const [n,d] of [[-1,2],[5,0],[1,1.5],[1,-1]])assert.throws(()=>longDivision(n,d));
});
