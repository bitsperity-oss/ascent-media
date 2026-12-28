import {test} from "node:test";
import assert from "node:assert/strict";
import {checkAnswer} from "../tasks/answer.js";
import {sample,fine,factorsOfSample,cancel,selection,identify,keep,
  refute,reduced,divide,first} from "../../../src/m06e14/parts.js";

const hit=(field,n,values={})=>checkAnswer(field,String(n),values).state==="ok";
test("One cancellation and exactly one collection of visiting marks match the plan",()=>{
  assert.equal(String(sample.q),"5/8");
  assert.equal(sample.end.text,"0,625");
  assert.equal(fine.end.text,"0,024");
  assert.ok(cancel({}));
  for(const a of factorsOfSample)for(const b of factorsOfSample){
    const same=a.side!==b.side&&a.value===b.value;
    assert.equal(!cancel({pins:[a.id,b.id]}),same);
  }
  assert.deepEqual(keep,["3","9","15","24"]);
  for(let k=0;k<256;k++){
    const pins=selection.filter((q,j)=>k&(1<<j)).map(q=>String(q.n)).reverse();
    assert.equal(!identify({pins}),pins.join(" ")==="24 15 9 3");
  }
});
test("A counterexample has to refer to the chosen mark and must actually refute the claim",()=>{
  const answers=new Map([[3,"1/6"],[6,"1/3"],[12,"2/3"],[15,"5/6"]]);
  for(let k=-3;k<=25;k++){
    const n=String(k);
    assert.equal(hit(refute,n),answers.has(k));
    for(const [j,z] of answers)assert.equal(hit(reduced,z,{n}),k===j);
    assert.ok(!hit(reduced,k+"/18",{n}));
  }
  assert.ok(hit(reduced,"2⁄3",{n:"6+6"}));
});
test("All acceptable pupil-designed rulers, each with its own first inner mark",()=>{
  const possible=[12,28,36,44];
  for(let k=-2;k<=55;k++){
    const d=String(k);
    assert.equal(hit(divide,d),possible.includes(k));
    for(let n=0;n<=50;n++)
      assert.equal(hit(first,n,{d}),possible.includes(k)&&n===k/4);
  }
  assert.ok(hit(first,"3·3",{d:"4·9"}));
});
