import test from "node:test";
import assert from "node:assert/strict";
import {evaluate} from "../tasks/answer.js";
import {immersion} from "../models/submerged.js";
import {verticalPair} from "../models/vertical-pair.js";
import {jar,both,cork,stone,allowance,firstStep,read,space,tank,smaller,fields,inspect,report} from "../../../src/m06j15/readings.js";

const own=values=>({own:true,rows:values.map(v=>({text:String(v),omitted:v===null}))});
test("the first completely submerged notch and a buffer at the rim",()=>{
  for(let i=0;i<=14;i++){
    assert.equal(!firstStep({hoist:i}),i===9);
    assert.equal(read(i).covered,i>=9);
    if(i>=9)assert.equal(read(i).reading,225);
  }
  for(let n=24;n<=60;n++){
    assert.equal(!allowance({water:n}),n===47);
    assert.equal(space(n).spill,Math.max(0,5*n+45-300));
  }
  assert.equal(immersion(tank,smaller,.6,280).spill,15);
});
test("own records can confirm a reading, warn of losses or lack a final check",()=>{
  for(let s=1;s<=1000;s++){
    for(const [end,verdict] of [[2*s,"same"],[s,"loss"],[null,"open"]]){
      const sheet=own([2*s,5*s,end]);
      const {rise,error}=inspect(sheet);
      assert.equal(error,"");
      assert.equal(rise,3*s);
      for(const answer of ["same","loss","open"]){
        const result=evaluate(fields,{sheet,rise:""+rise,verdict:answer});
        assert.equal(result.accepted,answer===verdict);
        assert.ok(result.reads.every(deps=>deps.has("sheet")));
      }
      assert.equal(evaluate(fields,{sheet,rise:""+(rise+1),verdict}).accepted,false);
      assert.match(report(sheet),new RegExp("= "+rise+" ml"));
    }
  }
  assert.equal(evaluate(fields,{rise:"167-135",verdict:"same"}).accepted,true);
  for(const sample of [[null,4,2],[5,null,null],[4,4,3],[6,5,4],[1,7,2],["1.5",7,1],["1e3",1,1],[1,10000,1],[0,9,0],[6,12,""]]){
    const sheet=own(sample);
    assert.ok(inspect(sheet).error);
    assert.equal(evaluate(fields,{sheet,rise:"32",verdict:"same"}).accepted,false);
  }
});
test("the stone rests below the cork, which is fully submerged in the second reading",()=>{
  assert.equal(immersion(jar,stone,0,205).reading,250);
  const state=immersion(jar,both,0,205);
  assert.equal(state.reading,274);
  assert.ok(state.covered);
  assert.equal(both.section(stone.height+.05).area,0);
  assert.throws(()=>verticalPair(stone,cork,-.01),RangeError);
  for(let i=0;i<=1000;i++){
    const y=both.height*i/1000;
    assert.ok(Math.abs(both.section(y).below-both.below(y))<1e-10);
  }
  assert.equal(both.below(both.height),69);
});
