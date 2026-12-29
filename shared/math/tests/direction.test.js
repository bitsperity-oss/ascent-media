import test from "node:test";
import assert from "node:assert/strict";
import { scripts,direction } from "../../../vision/mathematik/einstiege/index.js";
import { load } from "../../../vision/mathematik/plan.mjs";
import { voices } from "../audio/material.js";
import {gestures} from "../audio/six/gestures.js";

test("each composed entry names a real lesson, every effect a moment in that film",()=>{
  const plan=load(),lessons=new Map([...plan.bridges,...plan.years.flatMap(t=>t.topics)]
    .flatMap(t=>t.works.map(w=>[w.id,w])));
  for(const id of Object.keys(scripts)){
    const w=lessons.get(id);
    assert.ok(w,id);
    const {intent,still,effects}=direction(id);
    assert.ok(typeof intent==="string"&&intent.trim()===intent&&intent.length>18,id);
    assert.notEqual(intent,w.title,id);
    if(!["F","E"].includes(w.format)){
      assert.equal(still,undefined,id);
      assert.equal(effects,undefined,id);
      continue;
    }
    assert.ok(Number.isFinite(still)&&still>=0&&still<w.seconds,id+" Standbild");
    const events=JSON.parse(effects);
    let at=-1;
    for(const entry of events){
      const [t,name,from=0,to=from,level=.8,pitch=1]=entry;
      const where=id+" · "+JSON.stringify(entry);
      assert.ok(entry.length>=2&&entry.length<=6,where);
      assert.ok([t,from,to,level,pitch].every(Number.isFinite),where);
      assert.ok(t>=0&&t>=at&&t<w.seconds,where);
      assert.ok(id.startsWith("m06")?Object.hasOwn(gestures,name):voices.includes(name),where);
      assert.ok(Math.abs(from)<=1&&Math.abs(to)<=1,where);
      assert.ok(level>0&&level<=1&&pitch>=.4&&pitch<=2,where);
      at=t;
    }
  }
});
