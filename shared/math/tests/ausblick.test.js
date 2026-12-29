import {test} from "node:test";
import {strict as assert} from "node:assert";
import {load} from "../../../vision/mathematik/plan.mjs";
import {approach} from "../../../tools/math/primer/approach.js";
import {school} from "../../../tools/math/jahr/collect.js";
import {probes} from "../../../tools/math/primer/index.js";
import {rounds} from "../../../tools/math/ausblick/rounds.js";
import {beansAt,seeds} from "../../../tools/math/ausblick/seeds.js";
import {briefCheck} from "../tasks/brief-check.js";
import {evaluate} from "../tasks/answer.js";

const {topics}=school(load());
const paths=approach("ausblick/6",topics).trips;
test("Die Runden führen zur wirklichen Vorwissensfrage und nur zu deren früherem Werk",()=>{
  const seen=new Set();
  assert.equal(paths.length,Object.keys(rounds).length);
  for(const {id,steps} of paths){
    assert.equal(steps.length,4);
    for(const [index,step] of steps.entries()){
      const hash="ausblick/6/"+id+"/"+(index+1);
      const entry=approach(hash,topics);
      assert.equal(entry.path,step);
      assert.equal(entry.home,hash);
      const spec=step.work?probes[step.key]:rounds[id];
      if(step.work){
        assert.equal(step.work,spec.source);
        assert.equal(approach(hash+"/"+step.work,topics).work,step.work);
        assert.match(step.key,/^7[A-L]\/6[A-L]$/);
        assert.ok(!seen.has(step.from));seen.add(step.from);
        assert.equal(entry.topic.id,step.from);
      }
      assert.equal(approach(hash+"/mv01",topics),undefined);
      assert.match(step.field.msc,/^97/);
      assert.ok(spec.hint&&spec.task&&spec.solution&&spec.transfer&&spec.picture.explain);
      const check=briefCheck(spec.fields);
      assert.equal(check.shown,false);
      for(const q of spec.fields)check.edit(q.id,q.options?q.answer:String(q.answer));
      assert.ok(check.check().accepted);
      assert.equal(check.status(),"solo");
    }
  }
  for(const bad of ["ausblick/6/saat/0","ausblick/6/saat/4/m06k09","ausblick/6/saat/5",
    "ausblick/6/saat/2/m06a11","ausblick/6/saat/2/m06e02/mehr","ausblick/6/","ausblick/7"])
    assert.equal(approach(bad,topics),undefined,bad);
});
test("24 Bohnen bleiben einzeln verfolgbar und landen genau paarweise",()=>{
  const bags=[4,4,4,12];
  const answer={packet:String(3/bags.length*100),loose:String(12/bags.reduce((a,b)=>a+b)*100),reason:"size"};
  assert.ok(evaluate(seeds.fields,answer).accepted);
  for(const mistake of [{packet:"50"},{loose:"75"},{reason:"shade"}])
    assert.ok(!evaluate(seeds.fields,{...answer,...mistake}).accepted);
  for(let i=0;i<=1000;i++){
    const beans=beansAt(i/1000);
    assert.equal(new Set(beans.map(b=>b.id)).size,24);
    for(const [j,a] of beans.entries()){
      assert.equal(a.light,j>=12);
      if(i===1000&&j>=12)assert.equal(a.x,beans[j-12].x);
      for(const b of beans.slice(j+1))
        assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>a.radius+b.radius+3.99);
    }
  }
});
