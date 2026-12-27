import test from "node:test";
import assert from "node:assert/strict";
import { orbitOfRule,stairs,affineStep,filling } from "../models/iteration.js";

test("Affine solutions include the repelling and non-unique cases",()=>{
  for(const [a,b] of [[.75,5],[2,-10],[1,1],[1,0],[0,2],[-.5,2]]){
    const model=affineStep(a,b);
    for(const start of [4,9,10,11]){
      const row=model.start(start);
      const values=orbitOfRule(model.next,start,10);
      let value=row.first;
      values.forEach((v,i)=>{
        assert.equal(row.term(i).number(),v);
        assert.equal(row.term(i).equals(value),true);
        value=model.exact(value);
      });
    }
    assert.equal(model.everyFixed,a===1&&b===0);
    if(model.fixed)assert.ok(model.exact(model.fixed).equals(model.fixed));
  }
});
test("A staircase alternates the iteration rule and the identity",()=>{
  const {law}=filling(20,.25);
  assert.deepEqual(stairs(law.next,4,3).corners,[[4,0],[4,8],[8,8],[8,11],[11,11],[11,13.25],[13.25,13.25]]);
  assert.ok(law.fixed.equals(20));
  assert.throws(()=>stairs(law.next,4,-1));
});
test("Filling: identical first change, different next day and maximum gain",()=>{
  const simple=filling(100,.1),joint=filling(100,.5,{logistic:true});
  for(const model of [simple,joint]){
    assert.equal(model.exact(20).number(),28);
    assert.ok(model.exact(100).equals(100));
    for(let i=0;i<=100;i++)assert.ok(model.next(i)>=i&&model.next(i)<=100);
  }
  assert.equal(simple.exact(28).number(),35.2);
  assert.equal(joint.exact(28).number(),38.08);
  assert.ok(joint.exact(0).equals(0));assert.equal(joint.gain(50),12.5);
  for(let i=0;i<=100;i++){
    assert.ok(joint.gain(i)<=joint.gain(50));
    assert.ok(Math.abs(joint.gain(i)-joint.gain(100-i))<1e-10);
  }
  assert.throws(()=>filling(0,.1));
  assert.throws(()=>filling(100,1.1));
});
