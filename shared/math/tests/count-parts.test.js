import test from "node:test";
import assert from "node:assert/strict";
import { countParts } from "../models/count-parts.js";

test("Ein Blatt in Häufigkeit, Anteil, Winkel und Lage auf dem Rand",()=>{
  const g=countParts([12,5,3]);
  assert.deepEqual(g.parts.map(p=>p.degrees.number()),[216,90,54]);
  assert.deepEqual(g.parts.map(p=>p.percent.number()),[60,25,15]);
  assert.deepEqual(g.parts.map(p=>[p.start,p.end]),[[0,12],[12,17],[17,20]]);
  const c=[200,200];
  for(let i=0;i<20;i++)assert.equal(g.pick(c,...g.rim(c,150,i)),i);
  assert.equal(g.pick(c,...c),undefined);
  assert.equal(g.pick(c,350,200),5);
});
test("Auch eine leere Kategorie und eine geänderte Beobachtung lassen eine ganze Umdrehung",()=>{
  for(const a of [[12,5,3],[11,5,4],[12,5,4],[0,2,1]]){
    const g=countParts(a),sum=k=>g.parts.map(p=>p[k]).reduce((u,v)=>u.add(v));
    assert.ok(sum("percent").equals(100));
    assert.ok(sum("degrees").equals(360));
    assert.equal(g.parts.at(-1).end,g.n);
  }
  for(const a of [[],[0,0],[1,-1,1],[1,.5]])assert.throws(()=>countParts(a),RangeError);
});
