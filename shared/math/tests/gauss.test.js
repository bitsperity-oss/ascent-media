import assert from "node:assert/strict";
import test from "node:test";
import { augmented,rowStep,profile,gauss } from "../models/gauss.js";
import { Fraction } from "../core/numbers.js";

const system=[[1,1,1,6],[1,-1,0,0],[0,1,1,4]];
function certify(input){
  const result=gauss(input);
  let rows=augmented(input);
  for(const s of result.steps){
    assert.deepEqual(s.before,rows);rows=rowStep(rows,s.action).rows;
    assert.deepEqual(rowStep(rows,s.inverse).rows,s.before);
  }
  assert.deepEqual(result.rows,rows);assert.ok(profile(rows).echelon);
  if(result.kind==="empty"){
    assert.equal(result.augmentedRank,result.rank+1);
    assert.ok(rows[result.conflict].slice(0,-1).every(q=>q.equals(0))&&rows[result.conflict].at(-1).n);
    return result;
  }
  assert.equal(result.rank,result.augmentedRank);
  assert.equal(result.rank+result.basis.length,rows[0].length-1);
  for(const [i,v] of [result.origin,...result.basis].entries()){
    for(const r of result.start){
      const x=v.reduce((s,q,k)=>s.add(q.mul(r[k])),new Fraction(0));
      assert.ok(x.equals(i?0:r.at(-1)));
    }
    if(i)assert.ok(result.free.every((k,j)=>v[k].equals(Number(j===i-1))));
  }
  return result;
}
test("Each elementary row operation is invertible, with a rational factor on both sides",()=>{
  for(const op of [{type:"swap",to:0,from:1},{type:"scale",to:0,factor:"-2/3"},{type:"add",to:1,from:2,factor:".125"}]){
    const s=rowStep(system,op);
    assert.deepEqual(rowStep(s.rows,s.inverse).rows,augmented(system));
  }
  assert.throws(()=>rowStep(system,{type:"scale",to:1,factor:0}),/null/);
  assert.throws(()=>rowStep(system,{type:"add",to:0,from:0,factor:-1}),/verschiedene/);
  assert.throws(()=>rowStep(system,{type:"swap",to:0,from:3}));
  assert.throws(()=>augmented([[1,2],[0]]));
  assert.equal(profile([[0,0],[1,1]]).echelon,false);
  assert.equal(profile([[0,0],[0,0]]).echelon,true);
});
test("A common elimination acts on all right columns and keeps their true pivot indices",()=>{
  const input=[[.8,.1,1,0],[.2,.9,0,1]];
  let rows=input;
  const steps=[{type:"add",to:1,from:0,factor:"-1/4"},{type:"scale",to:1,factor:"8/7"},
    {type:"add",to:0,from:1,factor:"-1/10"},{type:"scale",to:0,factor:"5/4"}];
  for(const op of steps){
    const step=rowStep(rows,op);
    assert.deepEqual(rowStep(step.rows,step.inverse).rows,step.before);
    rows=step.rows;
  }
  assert.deepEqual(rows,augmented([[1,0,"9/7","-1/7"],[0,1,"-2/7","8/7"]]));
  assert.deepEqual(profile(rows,2),{leads:[0,1],echelon:true,conflict:-1});
  for(const j of [2,3]){
    const pair=[[1,1,1,0],[0,0,0,0]];
    pair[1][j]=1;
    assert.deepEqual(profile(pair,2),{leads:[0,j],echelon:true,conflict:1});
  }
  for(const n of [-1,0,1.5,4])assert.throws(()=>profile(input,n),RangeError);
});
test("Exact echelon form separates dimension, consistency and redundant conditions",()=>{
  assert.deepEqual(certify(system).origin.map(String),["2","2","2"]);
  const none=certify([...system,[1,1,1,5]]);
  assert.equal(none.kind,"empty");assert.equal(none.rank,3);
  const g=certify([[1,1,0,4],[0,1,1,5],[1,0,-1,-1]]);
  assert.equal(g.kind,"family");assert.equal(g.rank,2);
  assert.deepEqual(certify([[0,0,1,2],[0,0,2,4]]).free,[0,1]);
  assert.equal(certify([[0,0,0],[0,0,0]]).rank,0);
  assert.equal(certify([[0,1],[0,2]]).augmentedRank,1);
  assert.equal(certify([[1,0],[1,"1/1000000000000000000000000"]]).kind,"empty");
  assert.deepEqual(certify([[0,0,2,1],[0,3,1,2],[5,1,1,1]]).origin.map(String),["0","1/2","1/2"]);
});
