import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load, catalog } from "../../../vision/mathematik/plan.mjs";
import { records,search,disciplines,strands,views } from "../../../tools/math/guide-index.js";

const plan=load();
const metadata={};
const available=w=>Object.hasOwn(plan.status.completed,w.id);
const expected=catalog(plan).works.filter(w=>Object.hasOwn(plan.status.completed,w.name));
const quizzes=plan.years.flatMap(y=>y.topics).flatMap(t=>t.works).filter(w=>w.format==="P"&&available(w));
const topics=[...plan.years.flatMap(y=>y.topics),...plan.bridges].map(t=>({
  ...t,grade:t.id.startsWith("V")?"Brücken":t.id.slice(0,-1),
  works:t.works.filter(available).map(w=>{
    const url=new URL("../../../works/"+w.id+"/work.json",import.meta.url);
    const {summary,description,place,tags}=JSON.parse(readFileSync(url));
    metadata[w.id]={summary:summary.de,description:description.de,place,msc:tags[0].slice(8).toUpperCase()};
    const {mode,name:format}=plan.formats[w.format];
    return {...w,mode,format};
  })
}));
const data=records(topics,metadata);
const hits=(query,filters={})=>search(data,{query,...filters});

test("each strand visits one real topic per grade without skipping a year",()=>{
  assert.equal(views.length,plan.years.length);
  assert.equal(strands.length,4);
  for(const {steps} of strands){
    assert.equal(steps.length,plan.years.length);
    for(const [index,[id,question]] of steps.entries()){
      assert.ok(plan.years[index].topics.some(t=>t.id===id),id);
      assert.match(question,/\?$/);
    }
  }
});

test("learner search covers each package in its published Science / Mathematics classification",()=>{
  assert.deepEqual(data.map(x=>x.work.id).sort(),expected.map(x=>x.name).sort());
  assert.equal(hits("").length,data.length);
  for(const {work,place,msc} of data){
    const definition=plan.fields[work.field];
    assert.deepEqual(place,["Science","Mathematics",...definition.path]);
    assert.ok(Object.hasOwn(disciplines,place[2]));
    assert.equal(msc,definition.msc);
    assert.equal(hits(work.id).at(0)?.work.id,work.id);
  }
  for(const {id,works} of topics){
    const expected=works.map(w=>w.id).sort();
    assert.deepEqual(hits(id).map(h=>h.work.id).sort(),expected);
  }
});

test("German spelling, roles, codes, bridge and format filters compose",()=>{
  assert.equal(hits("Kiesel auf warmem Holz")[0].work.id,"m07f01");
  assert.equal(hits("m13l07")[0].work.id,"m13l07");
  assert.deepEqual(hits("Brüche").map(h=>h.work.id),hits("Brueche").map(h=>h.work.id));
  assert.ok(hits("Brüche").length>0);
  assert.ok(hits("groessen",{grade:"Brücken"}).some(h=>h.topic.id==="V5"));
  const films=topics.find(t=>t.id==="7F").works.filter(w=>w.mode==="Faszination"&&plan.fields[w.field].path[0]==="Algebra");
  assert.ok(films.some(w=>w.id==="m07f01")&&films.some(w=>w.id==="m07f09"));
  assert.deepEqual(hits("7f",{mode:"Faszination",subject:"Algebra"}).map(h=>h.work.id),films.map(w=>w.id));
  assert.ok(hits("97H20",{format:"Erklärfilm"}).length>0);
  assert.deepEqual(hits("",{format:"Kurztest"}).map(x=>x.work.id),quizzes.map(w=>w.id));
  assert.equal(hits("7F",{grade:"8"}).length,0);
  assert.equal(hits("V3",{mode:"Verstehen"}).length,1);
});
