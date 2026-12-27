import { test } from "node:test";
import assert from "node:assert/strict";
import { chord } from "../models/chord.js";
import { splitSight } from "../models/inscribed.js";

test("the helper diameter recovers the angle of the opposite arc in all three cases",()=>{
  const cases=new Set();
  for(const angle of [2,76,100,174,180])for(const start of [-89,0,45,128]){
    const c=chord([251,190],139,angle,{start});
    for(let i=0;i<360;i++){
      if(!i||i===angle){assert.throws(()=>splitSight(c,i));continue;}
      const {kind,a,b,sight,opposite,hits}=splitSight(c,i);
      cases.add(kind);
      assert.equal(kind==="edge",!!hits);
      for(const row of [a,b])assert.ok(Math.abs(2*row.alpha-row.central)<1e-8);
      const together=(u,v)=>kind==="outside"?Math.abs(u-v):u+v;
      assert.ok(Math.abs(sight-together(a.alpha,b.alpha))<1e-8);
      assert.ok(Math.abs(opposite-together(a.central,b.central))<1e-8);
      assert.ok(Math.abs(opposite-2*sight)<1e-8);
    }
  }
  assert.deepEqual(cases,new Set(["inside","outside","edge"]));
});
