import assert from "node:assert/strict";
import test from "node:test";
import { beaker,strip } from "../view/amount.js";
import { palette } from "../material/editions.js";
const canvas={beginPath(){},fill(){},roundRect(){},save(){},restore(){},translate(){},rotate(){},scale(){},
  setLineDash(){},moveTo(){},lineTo(){},stroke(){},createLinearGradient:()=>({addColorStop(){}}),
  measureText:()=>({width:17}),fillText(){},globalAlpha:1};
const p=palette("linen");
test("a step index, fraction of a unit and physical length are distinct",()=>{
  const pos=strip(canvas,p,{x:60,y:120,unit:320,wholes:2,parts:4,amount:1.25});
  assert.deepEqual([0,4,5,8].map(i=>pos(i/4)),[60,380,460,700]);
  const thirds=strip(canvas,p,{y:80,parts:3,fine:12,amount:1/3});
  const quarters=strip(canvas,p,{y:226,parts:4,fine:12,amount:1/4});
  assert.equal(thirds(1),quarters(1));
  assert.equal(thirds(1/3)-quarters(1/4),600/12);
  assert.throws(()=>strip(canvas,p,{y:80,parts:4,fine:7}));
});
test("subdividing a straight scale leaves its litre and fifth quarter at fixed levels",()=>{
  for(const parts of [1,3,4,12]){
    const y=beaker(canvas,p,{x:201,y:353,unit:210,parts,capacity:1.5,refine:12});
    assert.equal(y(1),143);
    assert.equal(y(5/4),90.5);
  }
});
test("height graduations remain distinct from readings in litres",()=>{
  for(const [opts,suffix] of [[{},"l"],[{unitText:"mm",tickRight:true},"mm"]]){
    const marks=[];
    beaker({...canvas,fillText:t=>marks.push(t)},p,{x:203,y:313,unit:25,markers:[0,6],capacity:8,...opts});
    assert.deepEqual(marks,["0 "+suffix,"6 "+suffix]);
  }
});
