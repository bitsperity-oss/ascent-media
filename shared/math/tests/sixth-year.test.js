import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "../../../vision/mathematik/plan.mjs";
import { direction } from "../../../vision/mathematik/einstiege/index.js";
import { paper } from "../../../tools/math/paper.js";
import { windowAt } from "../../../tools/math/guide-art.js";
import { views,firstGrade } from "../../../tools/math/guide-index.js";

const plan=load(),six=plan.years.find(y=>y.grade===6);

test("Class six starts with natural numbers and teaches its other prerequisites on the way",()=>{
  const ready=new Set(["V1"]);
  for(const t of six.topics){
    assert.ok(t.requires.length>0,t.id);
    for(const id of t.requires)assert.ok(ready.has(id),t.id+" uses "+id);
    const rows=paper(plan,t).tasks;
    const practice=rows.filter(q=>q.source==="Ascent");
    assert.ok(practice.length>=2,t.id);
    for(const task of practice){
      assert.ok(task.task.length&&task.check.length,task.ref);
      for(const path of task.links)assert.ok(ready.has(path),task.ref+" links to "+path);
    }
    for(const w of t.works){
      if(!Object.hasOwn(plan.status.completed,w.id))continue;
      const {intent,effects}=direction(w.id);
      assert.ok(intent?.length>18,w.id+" braucht eine eigene Einleitung");
      if(["E","F"].includes(w.format))assert.ok(JSON.parse(effects).length,w.id);
    }
    ready.add(t.id);
  }
});

test("Every 5/6 competency has a practice page in sixth grade, including the solution",()=>{
  const tasks=six.topics.flatMap(t=>paper(plan,t).tasks);
  let count=0;
  for(const [section,max] of Object.entries(plan.standards.counts)){
    if(!section.startsWith("3.1."))continue;
    for(let n=1;n<=max;n++){
      const item=plan.standards.prompts.find(p=>{
        const [from,to=from]=p.numbers.split("-").map(Number);
        return p.section===section&&from<=n&&n<=to;
      });
      const ref=section+"/"+item.numbers;
      assert.ok(tasks.some(q=>q.ref===ref&&q.task===item.task&&q.check&&!q.preview),ref);
      count++;
    }
  }
  assert.equal(count,74);
});

test("The metre square, greenhouse and distant valley have the same centre and physical scale",()=>{
  assert.equal(firstGrade,6);
  assert.equal(views.length,plan.years.length);
  for(const [k,{grade}] of plan.years.entries()){
    const frame=windowAt(k);
    assert.equal(grade,firstGrade+k);
    assert.equal(frame.area,2.8125*4**k);
    assert.deepEqual(frame.at([0,0]),[.5,.5]);
    assert.deepEqual(frame.world([.5,.5]),[0,0]);
  }
  assert.equal(windowAt(1).width,4.5);
  assert.equal(windowAt(7).area,46080);
});
