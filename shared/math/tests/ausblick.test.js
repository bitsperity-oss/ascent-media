import {test} from "node:test";
import {strict as assert} from "node:assert";
import {load} from "../../../vision/mathematik/plan.mjs";
import {approach} from "../../../tools/math/primer/approach.js";
import {school} from "../../../tools/math/jahr/collect.js";
import {probes} from "../../../tools/math/primer/index.js";
import {rounds} from "../../../tools/math/ausblick/rounds.js";
import {sail,sailPlan} from "../../../tools/math/ausblick/sail.js";
import {winter,paintBox} from "../../../tools/math/ausblick/winter.js";
import {moth,stripAt} from "../../../tools/math/ausblick/moth.js";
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
  assert.deepEqual([...seen].sort(),topics.filter(t=>/^6[A-L]$/.test(t.id)).map(t=>t.id).sort());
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
test("Die Faltlinie halbiert den Winkel und erhält in jeder Lage die Länge",()=>{
  const [x0,y0]=stripAt(0);
  const direction=([x,y])=>Math.atan2(x-x0,y0-y)*180/Math.PI;
  const left=stripAt(4),right=stripAt(5,Math.PI);
  assert.ok(Math.abs(direction(right)-direction(left)-68)<1e-10);
  for(let i=0;i<=720;i++){
    const [x,y,z]=stripAt(4,Math.PI*i/720);
    assert.ok(Math.abs(Math.hypot(x-x0,y-y0,z)-4*64)<1e-10);
  }
  const end=stripAt(4,Math.PI);
  assert.ok(Math.abs(direction(right)-direction(end))<1e-10);
  assert.ok(Math.abs(Math.hypot(end[0]-right[0],end[1]-right[1])-64)<1e-10);
  const result={half:"34",gap:"0,125",why:"line"};
  assert.ok(evaluate(moth.fields,result).accepted);
  for(const mistake of [{gap:"0"},{half:"68"},{why:"same"}])
    assert.ok(!evaluate(moth.fields,{...result,...mistake}).accepted);
});
test("Die Tische ändern sich, die Töpfchen und die verschenkten zwölf bleiben",()=>{
  const nine=paintBox(9),six=paintBox(6);
  for(const [i,pot] of nine.entries()){
    const item=six[i];
    assert.deepEqual([pot.x,pot.y,pot.id],[item.x,item.y,item.id]);
    assert.equal(pot.table===null,item.table===null);
  }
  for(const [n,pots] of [[6,six],[9,nine]]){
    assert.equal(new Set(pots.map(o=>o.x+","+o.y)).size,48);
    assert.equal(pots.filter(o=>o.table===null).length,12);
    for(let i=0;i<n;i++)assert.equal(pots.filter(o=>o.table===i).length,36/n);
  }
  const numbers={morning:String(-2+4.5),all:String(9*4*4/3),six:String(9*4/6)};
  assert.ok(evaluate(winter.fields,numbers).accepted);
  for(const mistake of [{morning:"-6,5"},{all:"36"},{all:"45"},{all:"32"},{six:"8"}])
    assert.ok(!evaluate(winter.fields,{...numbers,...mistake}).accepted);
});
test("Das Regensegel behält beim Scheren Fläche, Zufluss und Überlauf",()=>{
  for(let i=0;i<=400;i++){
    for(const height of [3,2]){
      const {triangle:[a,b,c],area,water}=sailPlan(i/100,height);
      const measured=Math.abs((b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]))/2;
      assert.equal(measured,area);
      assert.equal(water.inlet.number(),120/(15*10)*10*measured);
      assert.equal(water.available.number(),32);
      assert.equal(water.overflow.number(),height===2?0:16);
    }
  }
  const numbers={depth:"120 / 15",area:"4*3/2",excess:"48-32"};
  assert.ok(evaluate(sail.fields,numbers).accepted);
  for(const mistake of [{depth:"0,8"},{area:"12"},{excess:"32"},{excess:"48"}])
    assert.ok(!evaluate(sail.fields,{...numbers,...mistake}).accepted);
});
