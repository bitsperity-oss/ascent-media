import test from "node:test";
import assert from "node:assert/strict";
import { growth,eulerPath } from "../models/evolution.js";
import { filling } from "../models/iteration.js";
const near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(y)),x+" ≠ "+y);

test("two days at twenty percent distinguish the clock in each model",()=>{
  const E=growth("exponential",.2),path=eulerPath(E,10,2,2);
  near(path.point(.5)[1],11);near(path.point(1.5)[1],13.2);near(path.last.B,14.4);
  near(path.last.exact,10*Math.exp(.4));
  let prev=0;
  for(const n of [1,2,4,8,16,128,512]){
    const end=eulerPath(E,10,2,n).last;
    assert.ok(prev<end.B&&end.B<end.exact);prev=end.B;
  }
  assert.throws(()=>eulerPath(E,10,2,0),RangeError);
  assert.throws(()=>path.point(3),RangeError);
});
test("all exact flows solve the rate law, compose and preserve their equilibria",()=>{
  for(const kind of ["exponential","limited","logistic"]){
    const M=growth(kind,.1,80);
    for(const B of M.equilibria){
      assert.equal(M.rate(B),0);assert.equal(M.at(B,1e4),B);
    }
    for(const B of [0,.001,4,20,40,80,100,1000])for(const t of [.5,2,10,21]){
      const h=1e-4;
      near(M.at(M.at(B,1),t),M.at(B,1+t));
      near((M.at(B,t+h)-M.at(B,t-h))/(2*h),M.rate(M.at(B,t)),1e-8);
      assert.equal(M.at(B,0),B);
      if(kind!=="exponential"){
        near(M.step(B,1),filling(80,.1,{logistic:kind==="logistic"}).next(B));
        if(B>80)assert.ok(M.at(B,t)>80&&M.at(B,t)<B);
      }
    }
  }
  assert.throws(()=>growth("limited",.2,0),RangeError);
  assert.throws(()=>growth("logistic",0,10),RangeError);
});
test("logistic and vacancy rates differ even at an empty patch",()=>{
  const L=growth("limited",.1,80),G=growth("logistic",.1,80);
  assert.deepEqual(G.peak,{B:40,rate:2});
  assert.deepEqual([L.rate(0),G.rate(0),L.rate(40),G.rate(40)],[8,0,4,2]);
  assert.equal(G.at(0,20000),0);
  assert.equal(G.at(10,20000),80);
  assert.ok(G.at(1e12,1e-14)>1e11);
  for(let B=0;B<=120;B++)assert.ok(G.rate(B)<=2);
  assert.ok(L.step(20,12)>80,"an excessively large Euler step must not be hidden");
  assert.ok(L.at(20,12)<80);
});
