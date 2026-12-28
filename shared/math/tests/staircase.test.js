import assert from "node:assert/strict";
import test from "node:test";
import { staircase } from "../models/staircase.js";

test("the base can be negative, zero or positive in every pilot example",()=>{
  for(const n of [2,3,4,5,6,7,8,9]){
    const board=staircase(n);
    for(let k=-999;k<=999;k++){
      const values=Array.from({length:n},(_,i)=>k+i);
      const sum=values.reduce((a,b)=>a+b);
      const expected={start:k,total:sum,value:Math.floor(sum/n),rest:sum-n*Math.floor(sum/n)};
      assert.deepEqual(board.divide(k),expected);
      assert.equal(board.rest,n%2?0:n/2);
    }
  }
  assert.deepEqual(staircase(4).divide(-4),{start:-4,value:-3,total:-10,rest:2});
});

test("a transfer never clones, hides or passes through a pebble",()=>{
  for(let n=1;n<=10;n++){
    const board=staircase(n);
    const start=board.at(0),end=board.at(board.steps);
    const heights=list=>Array.from({length:n},(_,i)=>list.filter(v=>v.x===i).length);
    assert.deepEqual(heights(start),Array.from({length:n},(_,i)=>i));
    assert.deepEqual(heights(end),Array.from({length:n},(_,i)=>board.q+Number(i>=n-board.rest)));
    assert.equal(end.filter(v=>v.spare).length,board.rest);
    assert.deepEqual(start,board.at(-1));
    assert.deepEqual(end,board.at(board.steps+1));
    for(let j=board.steps*101;j>=0;j--){
      const sample=board.at(j/101);
      assert.equal(new Set(sample.map(a=>a.id)).size,n*(n-1)/2);
      const moving=sample.filter(a=>a.moving);
      assert.equal(moving.length,Number(j%101!==0));
      for(const [i,a] of sample.entries()){
        assert.ok(a.x>=0&&a.x<=n-1&&a.y>=0&&a.y<=n-2);
        for(let l=0;l<i;l++){
          const b=sample[l];
          assert.ok(Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y))>=1-1e-10);
        }
      }
    }
  }
});

test("invalid or imprecise totals do not enter a drawing",()=>{
  for(const n of [0,2.1,65,NaN])assert.throws(()=>staircase(n),RangeError);
  const a=staircase(5);
  for(const k of [.1,"1",Number.MAX_SAFE_INTEGER,-Infinity])assert.throws(()=>a.divide(k),RangeError);
  assert.throws(()=>a.at(Infinity),RangeError);
});
