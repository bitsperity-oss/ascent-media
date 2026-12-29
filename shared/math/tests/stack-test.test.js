import {test} from "node:test";
import assert from "node:assert/strict";
import {stackTest} from "../models/stack-test.js";
import {Fraction as Q} from "../core/numbers.js";
import {checkAnswer} from "../tasks/answer.js";
import {minimum,other,current,prediction,windowOfMean} from "../../../src/m06f14/order.js";

test("A stack is measured once, then rounded to the closest graduation",()=>{
  for(const size of [1,5,10,25])for(const step of [1,new Q(1,2),new Q(1,10)]){
    for(let i=1;i<=24;i++){
      const scale=stackTest(new Q(i,100000),new Q(i+1,100000),{size,step});
      for(let j=1;j<=20;j++){
        const result=scale.trial(j);
        for(const [k,q] of [result.left,result.right].entries()){
          const u=(i+k)*size*j;
          assert.ok(q.mm.equals(new Q(u,100)));
          const d=Number(Q.from(step).d);
          assert.ok(q.shown.equals(new Q(Math.floor((u*d+50)/100),d)));
          assert.ok(q.window.has(q.mm));
        }
      }
    }
  }
  assert.throws(()=>stackTest(0,1));
  assert.throws(()=>stackTest(1,2,{size:1.5}));
  assert.throws(()=>stackTest(1,2,{step:0}));
  for(const n of [0,-5,1.3,1e6])assert.throws(()=>stackTest(1,2).trial(n));
});

test("The press admits the smallest stack or one of four own designs, each with its own figures",()=>{
  const answers=[[4,"3,2",3,4],[5,"4",4,5],[6,"4,8",5,6],[7,"5,6",6,7]];
  const fields=[prediction("left",true),prediction("left"),prediction("right")];
  const check=(field,value,bundles)=>checkAnswer(field,String(value),{bundles}).state==="ok";
  for(let bundles=0;bundles<=13;bundles++){
    const values={bundles};
    assert.equal(!minimum(values),bundles===3);
    assert.equal(!other(values),bundles>=4&&bundles<=7);
    for(const [n,...figures] of answers){
      for(const [i,v] of figures.entries())assert.equal(check(fields[i],v,bundles),n===bundles);
    }
    const model={values,done:true};
    assert.equal(current(model).count,30);
    assert.equal(current(model,true).count,other(values)?40:10*bundles);
  }
  assert.ok(check(fields[0],"0,08*60",6));
  assert.ok(!check(fields[1],"4,8",6));
  assert.ok(windowOfMean.has(new Q(95,1000)));
  assert.ok(!windowOfMean.has(new Q(105,1000)));
});
