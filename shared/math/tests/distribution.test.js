import assert from "node:assert/strict";
import test from "node:test";
import { distribution,twoTrials } from "../models/distribution.js";
import { Fraction as Q } from "../core/numbers.js";
import { stackPositions,balanceX,balanceValue } from "../view/harvest.js";

test("A tray of turned fruit keeps its assigned horizontal coordinate",()=>{
  assert.equal(balanceValue([0,0,0]),null);
  for(const counts of [[1,8,1],[5,0,5],[0,2,0]])assert.equal(balanceValue(counts),1);
  for(let i=0;i<3;i++)for(let n=1;n<=10;n++){
    const stack=stackPositions(i,n);
    assert.equal(stack.length,n);
    assert.equal(stack.reduce((sum,[x])=>sum+x,0)/n,balanceX(i));
  }
});

test("Independent trials induce a law on three counts and keep coincident outcomes",()=>{
  const {law}=twoTrials(.8);
  assert.deepEqual(law.atoms.map(a=>String(a.p)),["1/25","8/25","16/25"]);
  assert.ok(law.probability(x=>x.n>=x.d).equals(new Q(24,25)));
  for(const u of [0,.1,.25,.5,.75,1]){
    const f=twoTrials(u).law;
    assert.ok(Math.abs(f.mean.number()-2*u)<1e-12);
    assert.ok(Math.abs(f.variance.number()-2*u*(1-u))<1e-12);
  }
  assert.throws(()=>twoTrials(-1));
});
test("Normalized weights, moments and translated variables retain exact rational values",()=>{
  const law=distribution([0,1,2],[1,3,6],{counts:true});
  assert.equal(String(law.mean),"3/2");assert.equal(String(law.variance),"9/20");
  assert.equal(law.sd.toFixed(3),"0.671");
  const next=law.map(x=>x.mul(-2).add(3));
  assert.equal(String(next.mean),"0");
  assert.ok(next.variance.equals(law.variance.mul(4)));
  assert.ok(law.expect(x=>x.mul(x)).equals(law.mean.mul(law.mean).add(law.variance)));
  for(const [x,w] of [[[1],[0]],[[1,2],[-1,2]],[[1],[.5]],[[0,1],[1]]])
    assert.throws(()=>distribution(x,w));
  assert.throws(()=>distribution([1],[0],{counts:true}));
  const gap=distribution([0,4],[.5,.5]);
  assert.equal(gap.sd,2);assert.equal(gap.variance.number(),4);
  assert.ok(gap.probability(x=>x.equals(gap.mean)).equals(0));
});
