import test from "node:test";
import assert from "node:assert/strict";
import { remainders } from "../models/groups.js";
import { measureRods } from "../models/measure-rods.js";

test("the measuring stick and the remainder travel on clear paths at constant scale",()=>{
  for(const [a,b] of [[30,18],[84,60],[11,11],[22,3],[37,25]]){
    const unit=600/a;
    for(const row of remainders(a,b)){
      const sample=measureRods(row,{unit});
      for(let j=800;j>=0;j--){
        const {whole,placed,rest}=sample(Math.min(1,j/500),Math.max(0,(j-500)/300));
        assert.equal(whole.value,row.a);
        for(const z of placed)assert.equal(z.value,row.b);
        for(const z of rest)assert.equal(z.value,row.r);
        const sticks=j<500?placed:[...placed,...rest];
        for(const [i,s] of sticks.entries()){
          assert.ok(s.x>=80&&s.x+unit*s.value<=680+1e-8);
          assert.ok(s.y>=111&&s.y<=289);
          for(const d of sticks.slice(i+1)){
            assert.ok(s.x+unit*s.value<=d.x+1e-8||d.x+unit*d.value<=s.x+1e-8||Math.abs(s.y-d.y)>=55-1e-8);
          }
        }
        if(j>=500){
          const pieces=placed.filter(p=>p.y===111);
          assert.equal(pieces.length,row.q);
          assert.ok(Math.abs((pieces.at(-1).x-80)+(row.b+row.r-row.a)*unit)<1e-8);
        }
      }
      assert.deepEqual(sample(1,1).rest[0],row.r?{x:80,y:289,value:row.r}:undefined);
    }
  }
});

test("inconsistent remainders, early removal and overlapping rows fail at the model boundary",()=>{
  const [row]=remainders(30,18);
  assert.throws(()=>measureRods({...row,r:11},{unit:20}),RangeError);
  assert.throws(()=>measureRods(row,{unit:20,gap:55}),RangeError);
  assert.throws(()=>measureRods(row,{unit:20})(.5,.1),RangeError);
});
