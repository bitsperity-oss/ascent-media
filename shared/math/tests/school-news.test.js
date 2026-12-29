import {test} from "node:test";
import assert from "node:assert/strict";
import {checkAnswer} from "../tasks/answer.js";
import {accepted,checkStamp,initial,seats,shaded,changed,spots,counterexamples,places,saved,own}
  from "../../../src/m06g15/office.js";

const hit=(spec,v,values={})=>checkAnswer(spec,String(v),values).state==="ok";
test("Every layout with exactly three shade marks prints the same five groups",()=>{
  assert.equal(changed.added,3);
  assert.equal(String(changed.change),"25");
  assert.equal(String(changed.relative),"50");
  let choices=0;
  for(let n=0;n<256;n++){
    const pins=spots.flatMap((s,i)=>n&(1<<i)?[s.id]:[]);
    assert.equal(!checkStamp({pins}),pins.length===3);
    if(!checkStamp({pins}))choices++;
  }
  assert.equal(choices,56);
  assert.ok(checkStamp({pins:["1","1","2"]}));
  assert.deepEqual(accepted.map(p=>p.all),[16,24,32]);
  for(let n=1;n<=88;n++){
    const values={seats:String(n)},ok=[16,24,32].includes(n);
    assert.equal(hit(seats,n),ok);
    for(let k=0;k<=24;k++)assert.equal(hit(shaded,k,values),ok&&k===n*3/8);
    assert.equal(places({values,done:true}).all,ok?n:24);
  }
  assert.ok(hit(shaded,"3*3",{seats:"3*8"}));
});

test("Every counterexample needs its own interest and final balance",()=>{
  assert.deepEqual(counterexamples.map(p=>p.start.number()),[100,150,200,250]);
  const earned=own(),balance=own(true);
  for(let n=0;n<=600;n++){
    const values={money:String(n)},ok=n>=100&&n<=250&&n%50===0;
    assert.equal(hit(initial,n),ok);
    assert.equal(saved({values,done:true}).start.number(),ok?n:250);
    for(const k of [100,150,200,250]){
      assert.equal(hit(earned,3*k/100,values),n===k);
      assert.equal(hit(balance,k+3*k/100,values),n===k);
    }
  }
  assert.ok(hit(earned,"3/100*250",{money:"5*50"}));
  assert.ok(!hit(earned,"257,5",{money:"250"}));
  assert.ok(!hit(balance,"7,50",{money:"250"}));
});
