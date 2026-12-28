import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import { primerLibrary,separateQuestions } from "../../../tools/math/primer/library.js";
import { probes } from "../../../tools/math/primer/index.js";
import { sceneIndex } from "../../../tools/math/scene-index.js";
import { componentSearch } from "../../../tools/math/component-search.js";
import { folder } from "../../../tools/math/imports.js";

test("Slicing uses JavaScript object boundaries, including nested functions and braces in strings",()=>{
  const text=[
    'import {test} from "./functions.js";',
    'export const section={',
    '  "7F/7C": {question:"Wo steht die }?",judge:t=>({test:test(t)})},',
    '  "7F/V8": {question:"{",judge:()=>{return "}";}}',
    '};'
  ].join("\n");
  const parts=separateQuestions(text,"lesson.js");
  assert.deepEqual(parts.map(({id,line})=>[id,line]),[["vor-7F-7C",3],["vor-7F-V8",4]]);
  assert.ok(parts[0].contents.includes("test(t)")&&!parts[1].contents.includes("test(t)"));
  assert.ok(parts[1].contents.endsWith('return "}";}};'));
  for(const other of ["export const all={...x}","export const one={a:{}}","const x={};export const all=x"]){
    assert.throws(()=>separateQuestions(other,"lesson.js"),/lesson.js/);
  }
});

test("The two offline catalogues keep individual questions separate, down to the actual imported modules",async()=>{
  const {items}=await primerLibrary();
  assert.equal(items.length,Object.keys(probes).length);
  const {search,byId,parse,address}=sceneIndex(items);
  const files={},modules=[];
  for(const q of items){
    const src=probes[q.primer.key];
    assert.equal(q.entries.length,1,q.id);
    assert.equal(q.entries[0].duration,src.picture.duration);
    assert.equal(q.entries[0].hintOpens,false);
    assert.ok(q.modules.includes("tasks/answer.js"));
    assert.ok(q.modules.some(p=>/^(scenes|view)\//.test(p)),q.id);
    for(const part of q.modules){
      const path=folder+part;
      if(!files[path]){
        files[path]={imports:[],exports:[]};modules.push(path);
        assert.ok((await readFile(new URL("../"+part,import.meta.url),"utf8")).length>0);
      }
    }
    const [state]=parse(q.id+"/1/erfolg");
    assert.equal(state.t,src.picture.duration);
    assert.equal(parse(address(state))[0].id,q.id);
    assert.equal(parse(q.id+"/1/hilfe/8")[0].t,0);
  }
  assert.deepEqual(byId.get("vor-7F-7C").modules.toSorted(),["scenes/equal-gaps.js","tasks/answer.js"]);
  assert.deepEqual(search({query:"7F 7C Abstand",kind:"primer"}).map(u=>u.work.id),["vor-7F-7C"]);
  assert.equal(search({query:"7F 7C",kind:"clip"}).length,0);
  assert.equal(search({query:"7F 7C",grade:"8"}).length,0);
  assert.ok(search({query:"Vorwissen 7L 7J"}).length>0);
  const form="shared/math/scenes/open-rain.js";
  const garden="shared/math/material/greenhouse.js";
  if(!files[garden])modules.push(garden);
  files[garden]={imports:[],exports:[]};
  files[form].imports=[garden];
  const {find}=componentSearch({files,works:[],primers:items,modules,examples:[]});
  const byPlumbing=find({text:"vor-7L-7J greenhouse.js"});
  assert.equal(byPlumbing.length,1);
  assert.deepEqual(byPlumbing[0].usage[0].route,["tools/math/primer/07.js",form,garden]);
  assert.equal(find({text:"vor-7L-7J greenhouse.js",direct:true}).length,0);
  assert.equal(find({text:"vor-7L-7J open-rain.js",direct:true}).length,1);
  assert.deepEqual(find({text:"vor-7F-7C open-rain.js"}),[]);
  assert.equal(Object.keys(files).some(path=>path.startsWith("src/")),false);
});
