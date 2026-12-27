import assert from "node:assert/strict";
import test from "node:test";
import { faces,pairs,sum,frequency,laplace,series } from "../models/outcomes.js";
test("ordered pairs, mirrors, replacement and the sum distribution",()=>{
  const dice=pairs();
  assert.equal(dice.length,36);
  assert.deepEqual([...frequency(dice,sum).values()],[1,2,3,4,5,6,5,4,3,2,1]);
  assert.equal(laplace(dice,p=>sum(p)%2===0).probability.toString(),"1/2");
  assert.equal(laplace(dice,([a,b])=>a===6||b===6).probability.toString(),"11/36");
  assert.equal(laplace(faces,x=>x<=5).probability.toString(),"5/6");
  assert.equal(pairs(faces,faces,{allow:(a,b)=>a!==b}).length,30);
});
test("empirical counts match the very same visible sequence",()=>{
  const run=n=>series({seed:109,test:x=>x<=5,n});
  const data=run(300);
  assert.deepEqual(run(12).samples,data.samples.slice(0,12));
  assert.equal(data.hits,data.samples.filter(({draw})=>draw<=5).length);
  assert.equal(data.share.number(),data.hits/300);
  assert.throws(()=>laplace([],()=>true));
});
