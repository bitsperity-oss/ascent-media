import test from "node:test";
import assert from "node:assert/strict";
import {halfOpenTable} from "../models/half-open-table.js";

test("the upper boundary opens the following class, even with repeated measurements",()=>{
  const {classes,counts,rows,atLeast}=halfOpenTable([30,39.9,40,50,50,60,69.9],[30,40,50,60,70]);
  assert.deepEqual(counts,[2,1,2,2]);
  assert.deepEqual(classes[1],{from:40,to:50,count:1});
  assert.deepEqual(rows.slice(3,5),[{i:3,value:50,j:2,rank:0},{i:4,value:50,j:2,rank:1}]);
  assert.deepEqual(atLeast(40),{certain:5,possible:5});
  assert.deepEqual(atLeast(59.99),{certain:2,possible:4});
  assert.deepEqual(atLeast(70),{certain:0,possible:0});
  assert.throws(()=>atLeast(NaN),RangeError);
  for(const sample of [[],[29.9],[70],[30,Infinity],[NaN],[50,,50]])
    assert.throws(()=>halfOpenTable(sample,[30,40,50,60,70]),RangeError);
  for(const edges of [[20,30,30,40],[10,40,20,60],[10,,50],[12,Infinity]])
    assert.throws(()=>halfOpenTable([30],edges),RangeError);
});
test("sharp limits for every table of three whole values in three unequal intervals",()=>{
  const edges=[-1,1,2,5];
  const tables=new Map();
  for(let a=-1;a<=4;a++)for(let b=-1;b<=4;b++)for(let c=-1;c<=4;c++){
    const data=[a,b,c];
    const {counts,atLeast}=halfOpenTable(data,edges);
    const key=counts.join(",");
    if(!tables.has(key))tables.set(key,{atLeast,sets:[]});
    tables.get(key).sets.push(data);
  }
  for(const {atLeast,sets} of tables.values())for(let cut=-2;cut<=6;cut++){
    const options=sets.map(s=>s.filter(x=>x>=cut).length);
    assert.deepEqual(atLeast(cut),{certain:Math.min(...options),possible:Math.max(...options)});
  }
});
test("one different leaf can change the answer without changing any class count",()=>{
  const edges=[30,40,50,60,70];
  for(const leaf of [56,54]){
    const values=[52,44,60,32,68,46,50,leaf];
    const {counts,atLeast}=halfOpenTable(values,edges);
    assert.deepEqual(counts,[1,2,3,2]);
    assert.deepEqual(atLeast(60),{certain:2,possible:2});
    assert.deepEqual(atLeast(55),{certain:2,possible:5});
    assert.equal(values.filter(x=>x>=55).length,leaf===56?3:2);
  }
});
