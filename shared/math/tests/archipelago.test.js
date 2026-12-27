import assert from "node:assert/strict";
import test from "node:test";
import { archipelago,islandStep,islandCamera } from "../models/archipelago.js";
import { Fraction as Q } from "../core/numbers.js";

test("A camera centred on the last pair resolves sub-ulp separations",()=>{
  let s=archipelago();
  for(let i=0;i<32;i++)s=islandStep(s,new Q(1,10));
  assert.ok(s.at(-1).gap.number()<Number.EPSILON*s.at(-1).x.number());
  assert.equal(String(s.at(-1).gap),"1/"+10n**30n);
  const close=islandCamera(s,1);
  assert.ok(Math.abs(close.project(s.at(-2))-210)<1e-8);
  assert.equal(close.project(s.at(-1)),680);
  const far=islandCamera(s,0);
  assert.ok(Math.abs(far.project(s[0])-80)<1e-8);
  assert.throws(()=>islandStep(s,new Q(1,2)));
});
test("A newly selected fraction acts on the last interval only",()=>{
  const one=archipelago(),two=islandStep(one,new Q(1,2)),three=islandStep(two,new Q(1,3));
  assert.equal(one.length,2);
  assert.equal(String(three.at(-1).x),"500/3");
  assert.equal(String(three.at(-1).gap),"50/3");
  for(const q of [0,1,-1,new Q(1,10001)])assert.throws(()=>islandStep(one,q));
  for(const z of [0,.5,1]){
    const a=islandCamera(two,z),b=islandCamera(three,z,0);
    two.forEach(point=>assert.ok(Math.abs(a.project(point)-b.project(point))<1e-7));
  }
});
