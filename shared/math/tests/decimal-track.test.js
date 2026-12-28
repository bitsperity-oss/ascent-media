import test from "node:test";
import assert from "node:assert/strict";
import { decimalTrack } from "../core/decimal-track.js";
import { motion,linear } from "../core/motion.js";
import { decimal } from "../view/plot.js";
import { overflowRun } from "../models/overflow-run.js";

test("the number in a paused picture can be put back into the same calculation",()=>{
  for(const digits of [0,1,2,4,8]){
    const move=decimalTrack(digits,[0,-3],[3,0,linear],[8,5],[11,1,"cut"]);
    for(let i=0;i<1201;i++){
      const x=motion(i/100).at(move),label=decimal(x,digits);
      assert.equal(Number(label.replace("−","-").replace(",",".")),x);
      assert.equal(move(i/100),x);
    }
    assert.equal(move(-3),-3);
    assert.equal(move(10.99),5);
    assert.equal(move(11),1);
    assert.equal(motion(1,true).at(move),-3);
    assert.equal(motion(2,true).at(move),0);
  }
});

test("in either direction the overflow begins only on the correct side of the event",()=>{
  const run=overflowRun(),t=run.first;
  const sample=decimalTrack(2,[0,2],[4,t,linear],[5,t],[9,3,linear],[13,t,linear],[17,2,linear]);
  for(let i=0;i<=17000;i++){
    const u=i/1000,x=sample(u);
    if(u<4||u>13)assert.ok(x<t);
    else if(u>5&&u<13)assert.ok(x>t);
    else assert.equal(x,t);
    if(x!==t)assert.equal(Number(x.toFixed(2)),x);
  }
  assert.equal(sample(3.999),2.58);
  assert.equal(sample(5.001),2.59);
  assert.equal(run.at(sample(3.999)).spill,0);
  assert.ok(run.at(sample(5.001)).spill>0);
  assert.equal(sample(3,true),t);
  assert.equal(sample(6,true),t);
  const reverse=decimalTrack(1,[0,0],[1,-.52,linear],[2,-1,linear]);
  assert.equal(reverse(.99),-.5);
  assert.equal(reverse(1),-.52);
  assert.equal(reverse(1.01),-.6);
});

test("a track rejects collisions of distinct events inside one display interval",()=>{
  for(const n of [NaN,-1,16,1.5])assert.throws(()=>decimalTrack(n,[0,1]),RangeError);
  for(const x of [NaN,Infinity,1e16,[0,1]])assert.throws(()=>decimalTrack(2,[0,x]),RangeError);
  assert.throws(()=>decimalTrack(2,[0,1.231],[2,1.239]),RangeError);
  assert.throws(()=>decimalTrack(2,[0,0],[0,2]),RangeError);
  assert.throws(()=>decimalTrack(2,[0,0],[2,1,()=>Infinity])(1),RangeError);
});
