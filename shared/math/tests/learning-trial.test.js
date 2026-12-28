import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../../../vision/mathematik/plan.mjs";
import { paper } from "../../../tools/math/paper.js";
import { briefCheck } from "../tasks/brief-check.js";
import { walks,prepareTrials } from "../../../tools/math/lernprobe/walks.js";
import { localRoute,home,station,launch } from "../../../tools/math/lernprobe/route.js";
import { scenes,later,challenge } from "../../../tools/math/lernprobe/catalogue.js";
import { primerClip } from "../../../tools/math/primer/clip.js";

const plan=load(),six=plan.years.find(y=>y.grade===6);
const topics=six.topics.map(t=>({...t,paper:paper(plan,t)}));
prepareTrials(topics,plan);

test("Short visits link only to their own works in the order of the year",()=>{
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

test("The later precision question uses the printed task, conceals the solution and accepts each intended response",()=>{
  for(const t of topics.filter(t=>t.trial)){
    const spec=challenge(t),q=t.paper.recall;
    for(const k of ["task","solution","hint"])assert.equal(spec[k],q[k]);
    const state=briefCheck(spec.fields);
    const clip=primerClip(spec.picture);
    assert.ok(clip.duration>0,t.id);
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
    }
  }
});
