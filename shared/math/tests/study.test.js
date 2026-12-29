import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {catalog,load} from "../../../vision/mathematik/plan.mjs";
import {project} from "../../../tools/math/study/data.js";
import {workCode} from "../../../tools/math/work-code.js";

const plan=load();
const manuscript=readFileSync(new URL("../../../vision/Mathematik.md",import.meta.url),"utf8");
const {weeks,topics,works,edges,beans}=project(plan,manuscript);
const index=new Map(works.map(w=>[w.code,w]));

test("Study, workbook and published subject codes agree for each playlist",()=>{
  const all=catalog(plan).works;
  assert.equal(works.length,all.length);
  assert.equal(index.size,works.length);
  for(const [i,w] of works.entries()){
    const item=all[i];
    assert.equal(w.code,workCode(item.name)??w.topic);
    assert.equal(w.path,item.place.join(" → "));
    assert.ok(w.path.startsWith("Science → Mathematics → "));
    assert.ok(item.tags.includes("msc2020-"+w.msc.toLowerCase()));
    assert.equal(w.film,item.kind==="film");
    assert.equal(w.title,item.title.de);
    assert.ok(w.seconds>0&&w.brief.trim());
  }
  for(const t of topics){
    const group=works.filter(w=>w.topic===t.id);
    assert.deepEqual(group.map(w=>w.n),Array.from({length:t.count},(_,i)=>i+1));
    assert.match(t.focus,/^[ZRMFD]$/);
    for(const text of [t.task,t.hint,t.solution])assert.ok(text.trim());
    assert.deepEqual(edges.filter(e=>e.to===t.id).map(e=>e.from),t.requires);
  }
  for(const e of edges){
    assert.equal(index.get(e.source).topic,e.from);
    assert.equal(e.key,"#vorwissen/"+e.to+"/"+e.from);
    for(const text of [e.task,e.solution,e.hint,e.transfer]){
      assert.ok(text.trim());assert.doesNotMatch(text,/undefined|\[object Object\]/);
    }
  }
});

test("Screen time distinguishes film durations from estimates and excludes both open weeks",()=>{
  const six=works.filter(w=>w.topic.startsWith("6"));
  assert.deepEqual(weeks.flatMap(w=>w.works),six.map(w=>w.code));
  assert.deepEqual(weeks.flatMap(w=>w.fields.map(range=>[w.number,w.topic,...range])),
    [[2,"6A",21,22],[4,"6B",11,12],[7,"6C",5,6],[10,"6D",23,24],[12,"6E",13,14],[17,"6F",15,16],[21,"6G",17,18],[24,"6H",1,2],[26,"6I",19,20],[30,"6J",7,8],[31,"6K",9,10],[32,"6K",3,4],[33,"6K",9,10],[34,"6L",25,26]]);
  for(const week of weeks){
    const entries=week.works.map(id=>index.get(id));
    for(const [key,film] of [["fixed",true],["estimate",false]]){
      const seconds=entries.filter(w=>w.film===film).reduce((a,b)=>a+b.seconds,0);
      assert.equal(week[key],seconds);
    }
    assert.equal(week.fixed+week.estimate===0,!week.topic);
  }
});

test("Both printed views of the first scene have 37 beans, one marked, and one unfinished bundle",()=>{
  for(const [i,svg] of beans.entries()){
    const size=i?10:5;
    assert.equal(svg.match(/<g transform/g).length,37);
    assert.equal(svg.match(/<circle /g).length,6);
    assert.equal(svg.match(/fill="#e1ead7"/g).length,Math.floor(37/size));
    assert.equal(svg.match(/<rect /g).length,Math.ceil(37/size)+1);
  }
});
