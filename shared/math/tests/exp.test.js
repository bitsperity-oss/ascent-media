import test from "node:test";
import assert from "node:assert/strict";
import { exponential,logarithm,fromTriple } from "../models/exp.js";
const near=(v,w)=>assert.ok(Math.abs(v-w)<1e-8,v+" ≠ "+w);
test("The interval acts on distance from the asymptote, even below it",()=>{
  for(const a of [-7,6])for(const q of [.5,1.3,2])for(const period of [1,3]){
    const f=exponential(a,q,4,period);
    assert.equal(f.value(0),a+4);
    assert.equal(f.up,f.value(1)>f.value(0));
    for(let i=-16;i<=24;i++){
      const t=i/4;
      near(f.value(t+period)-4,(f.value(t)-4)*q);
      near(f.inverse(f.value(t)),t);
    }
    assert.equal(f.inverse(4),null);
    assert.equal(f.inverse(4-a),null);
  }
  for(const q of [0,-1,1,NaN])assert.throws(()=>exponential(6,q));
  assert.throws(()=>exponential(0,2));
  assert.throws(()=>exponential(6,2,0,0));
  const f=exponential(6,2,0,3),g=exponential(48,.5,0,2);
  near(f.value(6),24);near(g.value(6),6);
  near(f.value(3.6),g.value(3.6));
});
test("Determine the exact baseline and predict a fourth sensor reading",()=>{
  const {a,q,b,next}=fromTriple(14,8,5);
  assert.deepEqual([a,q,b,next].map(String),["12","1/2","2","7/2"]);
  assert.equal(String(fromTriple(1,3,7).next),"15");
  assert.equal(String(fromTriple("0,5",1,"1,25").next),"11/8");
  for(const xs of [[1,1,2],[4,3,2],[4,3,5],[1,2,2]])assert.throws(()=>fromTriple(...xs));
});
test("A logarithm reverses positive power values only",()=>{
  for(const q of [.25,.8,2,10])for(const t of [-5,-.5,0,1.2,6])near(logarithm(q,q**t),t);
  assert.equal(logarithm(.5,1),0);
  for(const args of [[1,3],[-1,4],[0,2],[2,0],[2,-1]])assert.throws(()=>logarithm(...args));
});
