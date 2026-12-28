import test from "node:test";
import assert from "node:assert/strict";
import { inkHints,cutHints,stepHints,inspectFilm } from "../../../tools/math/film-probe.js";

const ink=(text,l,t,options={})=>({text,l,t,r:l+40,b:t+20,px:24,alpha:1,...options});
test("film labels are compared in transformed pixels and reported in CSS pixels",()=>{
  const hints=inkHints({w:300,h:200,ratio:.5,t:7,ink:[
    ink("a",10,0),ink("−2",40,4),ink("h",276,13),ink("R",22,0,{rotated:true}),
    ink("b",19,0,{alpha:.3}),ink("cm",0,116,{px:16})
  ]});
  assert.deepEqual(hints.overlaps,[["a","−2",20]]);
  assert.deepEqual(hints.clips,[["h",8]]);
  assert.deepEqual(hints.small,[["cm",8]]);
});
test("German words for zero are valid, leaked JS and TeX are errors",()=>{
  const labels=["unter null","null","Nullstelle","NaN","x = undefined","Infinity","\\sqrt{2}"];
  const hints=inkHints({w:500,h:100,t:14,ratio:1,ink:labels.map((s,i)=>ink(s,50*i,20))});
  assert.deepEqual(hints.bugs,labels.slice(3));
});
test("formula objects must not leak into a rendered caption or transcript",()=>{
  const shot={caption:"Flächeninhalt",math:"A = (g · h) : 2",samples:[],at:49,len:7};
  for(const field of ["math","caption","alt"]){
    for(const text of ["A,=,[object Object]",["A","=",{kind:"fraction"}],"x = undefined"]){
      assert.throws(()=>cutHints({...shot,[field]:text}),/Filmtext bei 49 s/);
    }
  }
  assert.equal(cutHints(shot).dense,false);
});
test("caption pacing is a review flag, counting symbols as code points",async()=>{
  const short={caption:"𝑥".repeat(17),math:" ",len:1,samples:[]};
  const pass=cutHints(short);
  assert.equal(pass.textRate,17);
  assert.equal(pass.dense,false);
  assert.equal(cutHints({...short,math:"x² ∈ ℝ"}).dense,true);
  await assert.rejects(inspectFilm(null,{at:[-1]}));
  await assert.rejects(inspectFilm(null,{fractions:[1]}));
});

test("each input surface has its own layout, evidence step and review hints",()=>{
  const canvas=(label,...values)=>({label,w:340,h:200,ratio:1,ink:values});
  const first=canvas("Marke",ink("P",40,50));
  const other=canvas("Balken",ink("Q",40,50));
  const sample={phase:"submit",step:"2",missing:[],overflow:[],canvases:[first,other]};
  const clear=stepHints(sample);
  assert.equal(clear.step,"2");
  assert.equal(clear.review,false);
  assert.deepEqual(clear.views.map(v=>v.labels),[1,1]);
  assert.ok(stepHints({...sample,missing:[["button","",""]]}).review);
  assert.ok(stepHints({...sample,overflow:[["legend","","Einheit",7]]}).review);
  const warning=stepHints({...sample,canvases:[first,canvas("Folge",ink("Q",40,50),ink("R",39,50),ink("NaN",120,50))]});
  assert.equal(warning.review,true);
  assert.deepEqual(warning.bugs,["NaN"]);
  assert.equal(warning.views[0].overlaps.length,0);
  assert.equal(warning.views[1].overlaps.length,1);
});
