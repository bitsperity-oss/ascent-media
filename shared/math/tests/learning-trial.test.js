import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../../../vision/mathematik/plan.mjs";
import { paper } from "../../../tools/math/paper.js";
import { briefCheck } from "../tasks/brief-check.js";
import { checkAnswer } from "../tasks/answer.js";
import { trialIds } from "../../../tools/math/lernprobe/source.js";
import { cardTopics } from "../../../tools/math/lernprobe/export.js";
import { walks,prepareTrials } from "../../../tools/math/lernprobe/walks.js";
import { localRoute,home,station,launch } from "../../../tools/math/lernprobe/route.js";
import { scenes,later,challenge } from "../../../tools/math/lernprobe/catalogue.js";
import { primerClip } from "../../../tools/math/primer/clip.js";

const plan=load(),six=plan.years.find(y=>y.grade===6);
const topics=six.topics.map(t=>({...t,paper:paper(plan,t)}));
prepareTrials(topics,plan);

test("Short visits link only to their own works in the order of the year",()=>{
  assert.deepEqual(Object.keys(walks),topics.map(t=>t.id));
  assert.deepEqual(trialIds(["6"]),topics.map(t=>"probe-"+t.id));
  assert.deepEqual(trialIds(["6B","6B","6D"]),["probe-6B","probe-6D"]);
  assert.throws(()=>trialIds(["7F"]),/Keine Lernprobe/);
  assert.deepEqual(Object.keys(walks),Object.keys(scenes));
  assert.deepEqual(Object.keys(walks),Object.keys(later));
  for(const [id,walk] of Object.entries(walks)){
    const topic=topics.find(t=>t.id===id);
    assert.ok(topic.trial.field?.msc,id);
    assert.ok(topic.trial.field.path.length);
    assert.deepEqual(topic.works.filter(w=>topic.trial.steps.includes(w.id)).map(w=>w.id),topic.trial.steps,id);
    assert.ok(walk.steps.length>=2&&walk.steps.length<=3,id);
    for(const [i,s] of walk.steps.entries()){
      const where=station(id,i);
      assert.equal(localRoute(where,topics).index,i);
      const running=localRoute(launch(id,i,s.id),topics);
      assert.equal(running.index,i,id);
      assert.equal(running.work,s.id);
      assert.equal(running.now,where);
      const next=localRoute(running.next,topics);
      if(i+1<walk.steps.length)assert.equal(next.index,i+1);
      else assert.ok(next.rest);
      assert.ok(s.task.length>45&&s.cue.length>18&&s.check.length>32,s.id);
      const scene=scenes[id](i);
      assert.ok(scene.alt.length>18,s.id);
      assert.equal(typeof scene.paint,"function");
      assert.equal(localRoute(where+"/m06l99",topics),undefined);
    }
    const card=home(id)+"/karte";
    assert.ok(localRoute(card,topics).card);
    assert.equal(localRoute(card+"/"+walk.steps[0].id,topics),undefined);
    assert.equal(localRoute(home(id)+"/4",topics),undefined);
  }
  assert.equal(localRoute("lernprobe/7A",topics),undefined);
  assert.equal(localRoute("lernprobe/6A/2/../1",topics),undefined);
});

test("The player directory and portable set share just the needed topic data",()=>{
  const data=cardTopics(plan);
  assert.deepEqual(localRoute("lernprobe",data),{directory:true,cards:false});
  assert.deepEqual(localRoute("lernprobe/karten",data),{directory:true,cards:true});
  assert.equal(localRoute("lernprobe/karten/6A",data),undefined);
  assert.equal(localRoute("lernprobe",[]),undefined);
  assert.deepEqual(data.map(t=>t.id),topics.map(t=>t.id));
  for(const [i,t] of data.entries()){
    assert.deepEqual(t.trial,topics[i].trial);
    assert.deepEqual(t.paper,{recall:topics[i].paper.recall});
    assert.equal(t.works,undefined);
    assert.equal(t.status,undefined);
    assert.equal(localRoute(home(t.id)+"/karte",data).topic,t);
  }
});

test("The later precision question uses the printed task, conceals the solution and accepts each intended response",()=>{
  for(const t of topics.filter(t=>t.trial)){
    const spec=challenge(t),q=t.paper.recall;
    for(const k of ["task","solution","hint"])assert.equal(spec[k],q[k]);
    assert.ok(spec.transfer.length>60&&spec.sample.length>120,t.id);
    assert.notEqual(spec.sample,spec.solution);
    assert.notEqual(spec.sample,spec.transfer);
    const state=briefCheck(spec.fields);
    const clip=primerClip(spec.picture);
    assert.ok(clip.duration>0,t.id);
    for(const reduced of [false,true]){
      const withheld=clip.frame({assisted:true,done:false},clip.duration,reduced);
      assert.equal(withheld.t,0);
      assert.equal(withheld.model.show,false);
      assert.equal(withheld.alt,spec.picture.alt);
      const visible=clip.frame({done:true},clip.duration,reduced);
      assert.equal(visible.alt,spec.picture.explain);
      assert.equal(visible.model.show,true);
    }
    assert.equal(state.shown,false);
    assert.equal(state.compare(),false);
    assert.equal(state.check().accepted,false);
    for(const f of spec.fields)state.edit(f.id,f.options?f.answer:String(f.answer));
    assert.equal(state.check().accepted,true,t.id);
    assert.equal(state.status(),"solo");
    for(const f of spec.fields){
      const different=f.options?Object.keys(f.options).find(v=>![f.answer].flat().includes(v)):"999999991";
      state.edit(f.id,f.type==="multi"?[different]:different);
      assert.equal(state.shown,false);
      assert.equal(state.check().accepted,false,t.id+" "+f.id);
      assert.equal(state.status(),"practice");
      state.edit(f.id,f.options?f.answer:String(f.answer));
      assert.equal(state.check().accepted,true,t.id);
      assert.equal(state.status(),"assisted");
    }
  }
});

test("Later cards distinguish a mistaken comparison from a notation issue",()=>{
  function expect(id,key,values,state="ok"){
    const input=later[id]().fields.find(f=>f.id===key);
    for(const v of values)assert.equal(checkAnswer(input,v).state,state,id+" "+v);
  }
  expect("6C","place",["11/24","22/48","5/6 − 3/8"]);
  expect("6C","place",["0,46","1/2","2/24"],"retry");
  expect("6D","time",["16/18","(2/3) : (3/4)"]);
  expect("6D","time",["0,89","1/2"],"retry");
  expect("6E","length",[["750"]]);
  expect("6E","length",[["749"],["850"],["750","850"]],"retry");
  expect("6F","distance",["−2","10"],"retry");
  expect("6G","minutes",["25","90"],"retry");
  expect("6H","image",["(3 | 2)","3;2","6/2 | 2,0"]);
  expect("6H","image",["−3 | −2","3 | −2"],"retry");
  expect("6H","image",["3","3,2"],"syntax");
  expect("6J","after",["96","24","64"],"retry");
  expect("6K","first",["9","10"],"retry");
  expect("6L","share",["1/4","0,25","25%","25 %","1,5 : 6"]);
  expect("6L","share",["25","0,25%","1/3","1,5 / 4,5"],"retry");
  expect("6L","share",["%","25%%"],"syntax");
});
