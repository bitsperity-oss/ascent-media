import test from "node:test";
import assert from "node:assert/strict";
import { daisyMeadow,quadrats } from "../models/quadrats.js";

test("Gemeinsame Linien, Ecken und der Außenrand gehören zu genau einem Feld",()=>{
  const q=quadrats(2,2,[[0,0],[1,.3],[.2,1],[1,1],[2,2],[2,1],[1,2],[-1,0]]);
  assert.deepEqual(q.count().values,[1,1,1,4]);
  assert.equal(q.locate(1,.3).name,"A2");
  assert.equal(q.locate(1,1).name,"B2");
  assert.equal(q.locate(1,2.01),undefined);
  assert.throws(()=>q.count([q.plots[0],q.plots[0]]),RangeError);
  assert.throws(()=>q.every(3,3),RangeError);
});
test("Alle drei Starts zusammen erfassen die Wiese ohne Lücke und ohne doppelte Meldung",()=>{
  const q=daisyMeadow(),all=q.count(),parts=[0,1,2].map(n=>q.every(3,n));
  assert.equal(all.total,54);assert.equal(all.mean,3);
  assert.deepEqual(parts.map(p=>p.mean),[2,4,3]);
  assert.deepEqual(parts[0].values,[3,0,2,3,2,2]);
  assert.deepEqual(parts[0].sample.map(p=>p.name),["A1","A4","B1","B4","C1","C4"]);
  assert.equal(new Set(parts.flatMap(p=>p.sample)).size,18);
  assert.equal(q.locate(3,1.5).name,"B4");
  assert.equal(q.locate(4.5,.5).heads.length,9);
});
