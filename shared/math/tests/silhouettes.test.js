import test from "node:test";
import assert from "node:assert/strict";
import { silhouettes,fitsProfile } from "../models/silhouettes.js";

test("Aufriss und rechte Ansicht verwenden je die höchste Säule auf dem Sehstrahl",()=>{
  const base=[0,0,2,1,3,0],goal=silhouettes(3,base);
  assert.deepEqual(goal.front,[1,3,2]);
  assert.deepEqual(goal.right,[3,2]);
  for(let n=0;n<4;n++){
    const v=[...base];v[1]=n;
    const field=silhouettes(3,v);
    assert.equal(field.volume,n+6);
    assert.equal(fitsProfile(field,goal),n<=2);
    assert.equal(field.height(1,1),n);
  }
  assert.equal(fitsProfile(goal,silhouettes(2,base)),false);
});
test("Zwei kleinste Pläne erfüllen beide Umrisse. Alle 4096 Pläne durchlaufen",()=>{
  const goal=silhouettes(3,[0,0,2,1,3,0]);
  const answers=[];
  for(let k=0;k<4**6;k++){
    const values=Array.from({length:6},(_,i)=>(k>>(2*i))&3);
    const plan=silhouettes(3,values);
    if(fitsProfile(plan,goal)&&plan.volume<=6)answers.push(values.join(""));
  }
  assert.deepEqual(answers.sort(),["002130","102030"]);
});
