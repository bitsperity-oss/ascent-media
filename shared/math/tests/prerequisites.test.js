import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { probes,prepare } from "../../../tools/math/primer/index.js";
import { approach } from "../../../tools/math/primer/approach.js";
import { primerClip } from "../../../tools/math/primer/clip.js";
import { links,drawingIds } from "../../../tools/math/primer/source.js";
import { load } from "../../../vision/mathematik/plan.mjs";
import { briefCheck } from "../tasks/brief-check.js";
import { checkAnswer } from "../tasks/answer.js";

const plan=load(),all=[...plan.bridges,...plan.years.flatMap(t=>t.topics)];
const topics=structuredClone(all);
prepare(topics,plan);
const keyList=topics.flatMap(t=>t.requires.map(from=>t.id+"/"+from));
const keys=Object.keys(probes);

test("Each prerequisite has one route to a specific earlier work, with its precise subject",()=>{
  assert.equal(keyList.length,keys.length);
  assert.deepEqual(new Set(keys),new Set(keyList));
  assert.deepEqual(topics.filter(t=>t.requires.length&&!t.prepare).map(t=>t.id),[]);
  assert.equal(new Set(keys.map(k=>probes[k].task)).size,keys.length);
  assert.deepEqual(new Set(links([])),new Set(keys));
  assert.deepEqual(drawingIds(["7F/7C","7F"]),["vor-7F-7C","vor-7F-V8","vor-7F-6C"]);
  assert.throws(()=>links(["../../../"]));
  for(const key of keys){
    assert.ok(keyList.includes(key),key);
    const route="vorwissen/"+key;
    const {topic,path,home}=approach(route,topics);
    const earlier=topics.find(t=>t.id===path.from);
    assert.ok(topics.indexOf(earlier)<topics.indexOf(topic),key);
    assert.deepEqual(topic.prepare.map(p=>p.from),topic.requires,key);
    assert.equal(home,route);
    assert.equal(path.work,probes[key].source,key);
    const ref=earlier.works.find(w=>w.id===path.work);
    assert.ok(["E","F","V","K","B","D","U","T"].includes(ref.format),key);
    assert.equal(approach(home+"/"+ref.id,topics).work,ref.id);
    assert.deepEqual(path.field,plan.fields[ref.field]);
    if(Object.hasOwn(plan.status.completed,ref.id)){
      const url=new URL("../../../works/"+ref.id+"/work.json",import.meta.url);
      const {place,tags}=JSON.parse(readFileSync(url));
      assert.deepEqual(["Science","Mathematics",...path.field.path],place);
      assert.ok(tags.includes("msc2020-"+path.field.msc.toLowerCase()),ref.id);
    }else{
      assert.ok(!Object.hasOwn(plan.status.completed,"review-"+topic.id),key);
    }
    const quiz=earlier.works.find(w=>w.format==="P");
    assert.equal(path.quiz,quiz?.id,key);
    if(quiz)assert.equal(approach(home+"/"+quiz.id,topics).work,quiz.id);
    assert.equal(approach("vorwissen/"+topic.id,topics).path.from,topic.requires[0]);
  }
});

test("Every sixth-grade idea has an explicit route back from the following year",()=>{
  const sixth=topics.filter(t=>/^6[A-L]$/.test(t.id));
  const seventh=topics.filter(t=>/^7[A-L]$/.test(t.id));
  const links=seventh.map(t=>{
    const route=t.prepare.find(p=>p.from.startsWith("6"));
    assert.ok(route?.work.startsWith("m06"),t.id);
    assert.ok(route.quiz?.startsWith("m06"),t.id);
    return route.from;
  });
  assert.deepEqual(links.toSorted(),sixth.map(t=>t.id));
});

test("Closed questions distinguish incomplete, wrong, equivalent and correct answers",()=>{
  for(const [key,q] of Object.entries(probes)){
    for(const text of [q.task,q.hint,q.goal,q.solution,q.transfer]){
      assert.ok(typeof text==="string"&&text.trim()===text&&text.length>=12,key+" · "+text);
      assert.doesNotMatch(text,/undefined|NaN|\bTODO\b|\s\s/u,key);
    }
    const trial=briefCheck(q.fields);
    assert.ok(q.fields.length<=3,key);
    assert.equal(trial.check().accepted,false);
    assert.equal(trial.status(),"open");
    for(const f of q.fields){
      assert.match(f.id,/^[a-z][a-zA-Z0-9-]*$/);
      assert.ok(f.wrong,key+" · "+f.id);
      if(f.options){
        const answers=[f.answer].flat();
        const options=Object.keys(f.options);
        assert.ok(options.length>=2&&answers.length>0&&answers.length<options.length,key);
        assert.ok(answers.every(a=>options.includes(a)));
        assert.equal(new Set(answers).size,answers.length);
        assert.equal(new Set(Object.values(f.options)).size,options.length);
        for(const candidate of options){
          const expected=f.type==="multi"?answers.length===1&&answers.includes(candidate):candidate===f.answer;
          assert.equal(checkAnswer(f,f.type==="multi"?[candidate]:candidate).state,expected?"ok":"retry",key);
        }
        trial.edit(f.id,f.type==="multi"?f.answer.slice().reverse():f.answer);
      }else{
        assert.ok(["number","term"].includes(f.type));
        const exact=String(f.answer);
        assert.equal(checkAnswer(f,"(").state,"syntax",key);
        assert.equal(checkAnswer(f,"("+exact+")+1").state,"retry",key);
        assert.equal(checkAnswer(f,"("+exact+")+0").state,"ok",key);
        trial.edit(f.id,exact.replaceAll(".",","));
      }
    }
    const verdict=trial.check();
    assert.ok(verdict.accepted&&!verdict.manual,key+" · "+JSON.stringify(verdict.evidence));
    assert.equal(trial.status(),"solo");
    const clip=primerClip(q.picture);
    assert.ok(clip&&clip.duration>0,key);
    const base=clip.frame({done:false,assisted:true},500);
    const end=clip.frame({done:true,values:trial.values},0,true);
    assert.equal(base.t,0);
    assert.equal(end.t,clip.duration);
    assert.ok(base.alt.length>12&&end.alt.length>12,key);
    if(clip.duration>0){
      assert.equal(base.model.show,false);assert.equal(end.model.show,true);
      assert.notEqual(base.alt,end.alt,key);
    }
  }
});

test("Incomplete local catalogues and unlisted detours do not open a question or work",()=>{
  const reduced=structuredClone(topics);
  const target=reduced.find(t=>t.id==="7F");
  const source=reduced.find(t=>t.id==="7C");
  source.works=source.works.filter(w=>w.id!=="m07c02");
  prepare(reduced,plan);
  assert.equal(target.prepare,undefined);
  assert.equal(approach("vorwissen/7F",reduced),undefined);
  for(const tail of ["","V1","7F/","7F//m07c02","7F/V9","7F/7C/","7F/7C/m07c04",
    "7F/7C/m07c02/","7F/V8/m07c02","7F/../../","__proto__","constructor"]){
    assert.equal(approach("vorwissen/"+tail,topics),undefined,tail);
  }
  assert.equal(approach("jahr/7F",topics),undefined);
});
