import test from "node:test";
import assert from "node:assert/strict";
import { load } from "../../../vision/mathematik/plan.mjs";
import { yearInfo } from "../../../tools/math/years.js";
import { paper } from "../../../tools/math/paper.js";
const plan=load();
const known=new Set(plan.bridges.map(b=>b.id));
test("Vorgriffe sind gekennzeichnet und ersetzen keine aktuelle Aufgabe",()=>{
  const topics=[...plan.bridges,...plan.years.flatMap(year=>year.topics)];
  for(const t of topics){
    const {tasks}=paper(plan,t);
    for(const row of tasks.filter(r=>r.preview)){
      assert.ok(row.links.includes(row.preview),row.ref);
      assert.ok(topics.findIndex(u=>u.id===row.preview)>topics.indexOf(t),row.ref);
      assert.ok(tasks.some(q=>!q.preview),t.id+" braucht eine Übung auf dem aktuellen Stand.");
    }
  }
  assert.equal(paper(plan,topics.find(t=>t.id==="10C")).tasks.filter(q=>q.preview==="11D").length,2);
  assert.ok(paper(plan,topics.find(t=>t.id==="11D")).tasks.filter(q=>q.links.includes("10C")).every(q=>!q.preview));
});
for(const year of plan.years){
  const paths=new Set(known);
  for(const t of year.topics)known.add(t.id);
  test("Eingangsfrage, Jahresbeweis, Rückgriffe und Blatt für Klasse "+year.grade,()=>{
    const first=yearInfo(year,year.topics[0]),last=yearInfo(year,year.topics.at(-1));
    const ids=year.topics.flatMap(t=>t.works.map(w=>w.id));
    assert.equal(first.count,ids.length);
    assert.equal(new Set(ids).size,ids.length);
    assert.equal(last.end.proof,year.proof);
    assert.equal(last.end.zoom,year.zoom);
    assert.equal(first.start.title,year.question);
    assert.ok(first.start.entry.length&&first.start.solution.length);
    assert.ok(last.end.hint.length&&last.end.solution.length);
    assert.equal(new Set(last.end.paths).size,2);
    for(const id of last.end.paths)assert.ok(ids.includes(id),id);
    for(const id of first.start.paths)assert.ok(paths.has(id),id);
    for(const [i,t] of year.topics.entries()){
      const info=yearInfo(year,t);
      assert.equal(!!info.start,i===0);
      assert.equal(!!info.end,i===year.topics.length-1);
      if(!plan.status.completed["review-"+t.id])continue;
      const {tasks}=paper(plan,t);
      assert.ok(tasks.length>0,t.id+" benötigt mindestens eine eigene oder zugeordnete Übung.");
      for(const row of tasks){
        assert.ok(row.check?.trim(),t.id+" "+row.ref);
        if(row.source)for(const link of row.links)assert.ok(known.has(link),link);
      }
      for(const id of t.requires)assert.ok(plan.status.completed["review-"+id],id);
    }
  });
}
