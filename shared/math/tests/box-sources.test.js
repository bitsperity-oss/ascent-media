import test from "node:test";
import assert from "node:assert/strict";
import {boxSources} from "../models/box-sources.js";
import {checkAnswer,evaluate} from "../tasks/answer.js";
import {halfOpenTable} from "../models/half-open-table.js";
import {measurements,classes} from "../scenes/herbarium.js";
import {checkOrder,checkInner,member,leaves,times,pairValues} from "../../../src/m06k15/cards.js";

test("every marker can be traced to the original readings, preserving ties in order",()=>{
  for(let n=2;n<=80;n++)for(let seed=0;seed<13;seed++){
    const data=Array.from({length:n},(_,i)=>(i*7+seed*3)%11-5);
    const {order,marks,summary}=boxSources(data);
    assert.deepEqual(order.map(i=>data[i]),summary.sorted);
    for(let i=1;i<order.length;i++)if(summary.sorted[i]===summary.sorted[i-1])
      assert.ok(order[i-1]<order[i]);
    const sorted=data.toSorted((a,b)=>a-b);
    for(const {value,slots,indices} of marks){
      const samples=indices.map(index=>data[index]);
      assert.deepEqual(samples,slots.map(i=>sorted[i]));
      assert.equal(samples.reduce((v,x)=>v+x,0)/samples.length,value);
    }
    const half=Math.floor(n/2);
    assert.ok(marks[1].slots.every(index=>index<half));
    assert.ok(marks[3].slots.every(index=>index>=n-half));
    assert.deepEqual(marks[2].slots,n%2?[half]:[half-1,half]);
  }
  for(const sample of [[],[1],[1,,3],[2,NaN]])assert.throws(()=>boxSources(sample),RangeError);
});
test("minimum, three medians and maximum are distinct operations on the eight cards",()=>{
  assert.equal(checkOrder({order:leaves.summary.sorted}),undefined);
  assert.match(checkOrder({order:measurements}),/Platz 1/);
  assert.deepEqual(leaves.summary.marks,[32,45,51,58,68]);
  assert.deepEqual(leaves.marks.map(m=>m.slots),[[0],[1,2],[3,4],[5,6],[7]]);
  assert.equal(leaves.summary.sorted.filter(v=>v>=60).length,2);
  assert.deepEqual(halfOpenTable(measurements,classes).counts,[1,2,3,2]);
  for(const a of "ABCDEFGH")for(const b of "ABCDEFGH")
    assert.equal(!checkInner({pins:[a,b]}),["DE","ED"].includes(a+b));
  assert.deepEqual(times.summary.marks,[6,8,10,12,18]);
  assert.equal(times.summary.sorted.filter(v=>v>=8&&v<=12).length,5);
});
test("the changed sixth and seventh cards are accepted exactly when the box and new count agree",()=>{
  const fields=[member(false),member(true)],solutions=[];
  for(let x=28;x<=71;x++)for(let y=28;y<=71;y++){
    const v={a:String(x),b:String(y)},data=leaves.summary.sorted.with(5,x).with(6,y);
    const ordered=data.every((v,i)=>!i||data[i-1]<=v);
    const matches=boxSources(data).summary.marks.every((v,i)=>leaves.summary.marks[i]===v);
    const one=data.filter(v=>v>=60).length===1;
    const yes=evaluate(fields,v).accepted;
    assert.equal(yes,ordered&&matches&&one);
    if(yes)solutions.push(pairValues(v));
  }
  assert.deepEqual(solutions,[[57,59],[58,58]]);
  assert.equal(evaluate(fields,{a:"116/2",b:"58,0"}).accepted,true);
  assert.equal(checkAnswer(fields[1],"59",{a:"58"}).state,"retry");
  assert.equal(evaluate(fields,{a:"56,5",b:"59,5"}).accepted,false);
  assert.deepEqual(pairValues({a:"1/0",b:""}),[null,null]);
});
