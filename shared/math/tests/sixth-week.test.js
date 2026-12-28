import { test } from "node:test";
import assert from "node:assert/strict";
import { load } from "../../../vision/mathematik/plan.mjs";
import { paper } from "../../../tools/math/paper.js";
import { books } from "../../../tools/math/heft/books.js";
import { prepareTrials } from "../../../tools/math/lernprobe/walks.js";
import { timetable } from "../../../tools/math/wochen/plan.js";
import { home,weekRoute,directory } from "../../../tools/math/wochen/route.js";

const plan=load(),six=plan.years.find(y=>y.grade===6),weeks=timetable(plan);
const topics=six.topics.map(t=>({...t,paper:paper(plan,t)}));
prepareTrials(topics,plan);

test("The weekly route follows the playlist, including films inserted outside number order",()=>{
  assert.equal(weeks.length,36);
  const sequence=topics.flatMap(t=>t.works.map(w=>w.id));
  assert.deepEqual(weeks.flatMap(w=>w.works),sequence);
  assert.deepEqual(weeks.filter(w=>!w.works.length).map(w=>w.number),[18,36]);
  assert.equal(new Set(weeks.map(w=>w.question)).size,weeks.length);
  for(const [i,w] of weeks.entries()){
    assert.equal(w.number,i+1);
    for(const text of [w.title,w.explore,w.question,w.solution]){
      assert.ok(text&&text.trim()===text,w.number);
      assert.doesNotMatch(text,/undefined|NaN|\bTODO\b|\s\s/u);
    }
    const topic=topics.find(t=>t.id===w.topic);
    for(const id of w.works)assert.ok(topic.works.some(s=>s.id===id),id);
    if(!topic)assert.deepEqual(w.sheets,[]);
  }
});

test("Every assigned practice sheet opens at the same page as the printed workbook",()=>{
  const {pages}=books(plan).get("Werkheft-6");
  for(const topic of topics){
    const sheets=weeks.filter(w=>w.topic===topic.id).flatMap(w=>w.sheets);
    assert.deepEqual(sheets.map(s=>s.no).toSorted((a,b)=>a-b),topic.paper.tasks.map((_,i)=>i+1),topic.id);
    for(const s of sheets){
      const id="a-"+topic.id+"-"+s.no;
      assert.ok(pages[s.folio-1].body.includes('id="'+id+'"'),id);
    }
  }
});

test("A week's playback never enters the next one and a later check never precedes its topic",()=>{
  const at=hash=>weekRoute(hash,weeks,topics);
  assert.deepEqual(at(directory),{directory:true});
  const recalls=[];
  for(const w of weeks){
    const start=home(w.number);
    assert.equal(at(start).week,w);
    for(const [i,id] of w.works.entries()){
      const gate=at(start+"/"+id);
      assert.equal(gate.now,start);
      assert.equal(gate.work,id);
      assert.equal(gate.next,w.works[i+1]?start+"/"+w.works[i+1]:start);
      assert.equal(at(gate.next).week,w);
    }
    for(const [type,key] of [["recall","karte"],["later","danach"]]){
      const route=at(start+"/"+key);
      if(!w[type]){
        assert.equal(route,undefined);continue;
      }
      assert.equal(route.topic.id,w[type]);
      assert.equal(route.now,start);assert.equal(route.card,true);
      const end=weeks.findLast(q=>q.topic===w[type]).number;
      if(type==="recall")assert.equal(w.number-end,3);
      else assert.ok(w.number>end&&w.number===weeks.length);
      recalls.push(route.topic.id);
    }
  }
  assert.deepEqual(recalls,topics.map(t=>t.id));
  for(const tail of ["/","/0","/01","/1/","/1/m06a15","/1/6A01","/1/m06a01/","/36/m06l10","/37","/1/__proto__"])
    assert.equal(at(directory+tail),undefined,tail);
  assert.equal(at("wochen/7/1"),undefined);
  assert.equal(weekRoute("wochen/6/6/karte",weeks,[]),undefined);
});
